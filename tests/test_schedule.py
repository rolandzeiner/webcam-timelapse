"""Active hours: which capture ticks save a frame, and which leave the slot empty."""

from __future__ import annotations

import datetime as dt
from unittest.mock import AsyncMock

import pytest
from freezegun.api import FrozenDateTimeFactory
from homeassistant.core import HomeAssistant

from custom_components.webcam_timelapse.const import (
    CONF_ACTIVE_END,
    CONF_ACTIVE_HOURS,
    CONF_ACTIVE_START,
    CONF_ACTIVE_SUN,
)
from custom_components.webcam_timelapse.schedule import (
    SUN,
    active_hours,
    captures_reach,
    is_active,
)

from .conftest import make_entry, setup_entry
from .test_coordinator import BASE, fire_tick


async def test_off_means_always(hass: HomeAssistant) -> None:
    assert active_hours({}) is None
    assert (
        active_hours({CONF_ACTIVE_HOURS: False, CONF_ACTIVE_START: "08:00:00"}) is None
    )
    assert active_hours({CONF_ACTIVE_HOURS: False, CONF_ACTIVE_SUN: True}) is None
    assert is_active(hass, None, BASE)


def test_reads_the_stored_clock_times() -> None:
    assert active_hours(
        {
            CONF_ACTIVE_HOURS: True,
            CONF_ACTIVE_START: "07:30:00",
            CONF_ACTIVE_END: "19:00",
        }
    ) == (dt.time(7, 30), dt.time(19, 0))


def test_falls_back_to_the_defaults_for_an_unreadable_time() -> None:
    assert active_hours(
        {CONF_ACTIVE_HOURS: True, CONF_ACTIVE_START: "", CONF_ACTIVE_END: "noon"}
    ) == (dt.time(6, 0), dt.time(22, 0))


@pytest.mark.parametrize(
    ("window", "interval", "start", "expected"),
    [
        # 07:30 UTC is 08:30 in winter and 09:30 in summer.
        (("08:00", "09:00"), 1440, "07:30", True),
        (("09:00", "10:00"), 1440, "07:30", True),
        (("10:00", "20:00"), 1440, "07:30", False),
        # Across midnight, and every twelve hours.
        (("22:00", "06:00"), 720, "11:00", True),
        # Up to an hour the start time counts for nothing.
        (("10:00", "10:30"), 60, "07:30", True),
        (("10:05", "10:25"), 30, "07:30", False),
    ],
)
async def test_whether_any_capture_falls_into_the_window(
    hass: HomeAssistant,
    freezer: FrozenDateTimeFactory,
    window: tuple[str, str],
    interval: int,
    start: str,
    expected: bool,
) -> None:
    await hass.config.async_set_time_zone("Europe/Vienna")
    freezer.move_to(BASE)
    times = (dt.time.fromisoformat(window[0]), dt.time.fromisoformat(window[1]))
    assert captures_reach(times, interval, dt.time.fromisoformat(start)) is expected


@pytest.mark.parametrize("today", ["2027-01-15", "2027-04-10", "2027-10-10"])
async def test_a_window_hit_only_in_winter_counts_all_year(
    hass: HomeAssistant, freezer: FrozenDateTimeFactory, today: str
) -> None:
    """Summer time lasts seven months, so half a year on can be summer again."""
    await hass.config.async_set_time_zone("Europe/Vienna")
    freezer.move_to(today)
    # 12:00 UTC is 13:00 in winter and 14:00 in summer.
    assert captures_reach((dt.time(12, 30), dt.time(13, 30)), 1440, dt.time(12, 0))


async def test_short_intervals_run_on_the_home_clock(hass: HomeAssistant) -> None:
    """Nepal is 5:45 ahead of UTC, and its hourly capture is still on the hour."""
    await hass.config.async_set_time_zone("Asia/Kathmandu")
    assert captures_reach((dt.time(10, 0), dt.time(10, 30)), 60, None)


@pytest.mark.parametrize(
    ("clock", "expected"),
    [
        ((5, 59), False),
        ((6, 0), True),
        ((21, 59), True),
        ((22, 0), False),
    ],
)
async def test_judges_the_tick_by_the_home_clock(
    hass: HomeAssistant, clock: tuple[int, int], expected: bool
) -> None:
    # 2026-08-01 is summer time in Vienna, UTC+2.
    await hass.config.async_set_time_zone("Europe/Vienna")
    window = (dt.time(6, 0), dt.time(22, 0))
    local = dt.datetime(2026, 8, 1, *clock, tzinfo=dt.UTC) - dt.timedelta(hours=2)
    assert is_active(hass, window, local) is expected


async def test_a_window_across_midnight(hass: HomeAssistant) -> None:
    await hass.config.async_set_time_zone("UTC")
    window = (dt.time(22, 0), dt.time(6, 0))
    assert is_active(hass, window, dt.datetime(2026, 8, 1, 23, 0, tzinfo=dt.UTC))
    assert is_active(hass, window, dt.datetime(2026, 8, 1, 5, 50, tzinfo=dt.UTC))
    assert not is_active(hass, window, dt.datetime(2026, 8, 1, 12, 0, tzinfo=dt.UTC))


@pytest.mark.real_capture_schedule
async def test_ticks_outside_the_active_hours_capture_nothing(
    hass: HomeAssistant, mock_fetch: AsyncMock, freezer: FrozenDateTimeFactory
) -> None:
    await hass.config.async_set_time_zone("UTC")
    freezer.move_to(BASE)
    # BASE is 12:00 UTC: the 12:10 tick is before the window, 12:20 inside.
    entry = make_entry(
        **{
            CONF_ACTIVE_HOURS: True,
            CONF_ACTIVE_START: "12:15:00",
            CONF_ACTIVE_END: "13:00:00",
        }
    )
    assert await setup_entry(hass, entry)
    coordinator = entry.runtime_data

    await fire_tick(hass, freezer, 10)
    mock_fetch.assert_not_called()
    assert coordinator.data["frame_count"] == 0
    # Not a pause: the camera is not reported as paused or offline.
    assert coordinator.data["paused"] is False

    await fire_tick(hass, freezer, 20)
    assert mock_fetch.call_count == 1
    assert coordinator.data["frame_count"] == 1


def test_sunrise_to_sunset_replaces_the_two_times() -> None:
    assert (
        active_hours(
            {
                CONF_ACTIVE_HOURS: True,
                CONF_ACTIVE_SUN: True,
                CONF_ACTIVE_START: "08:00:00",
                CONF_ACTIVE_END: "09:00:00",
            }
        )
        == SUN
    )


async def test_follows_the_sun_at_the_home(hass: HomeAssistant) -> None:
    # Vienna on 2026-08-01: noon local (10:00 UTC) is day, midnight is night.
    hass.config.latitude, hass.config.longitude, hass.config.elevation = 48.21, 16.37, 0
    assert is_active(hass, SUN, dt.datetime(2026, 8, 1, 10, 0, tzinfo=dt.UTC))
    assert not is_active(hass, SUN, dt.datetime(2026, 8, 1, 22, 0, tzinfo=dt.UTC))


@pytest.mark.real_capture_schedule
async def test_ticks_at_night_capture_nothing_with_sunrise_to_sunset(
    hass: HomeAssistant, mock_fetch: AsyncMock, freezer: FrozenDateTimeFactory
) -> None:
    await hass.config.async_set_time_zone("UTC")
    freezer.move_to(BASE)
    # On the 180th meridian 12:00 UTC is local midnight; on the 0th, noon.
    hass.config.latitude, hass.config.longitude, hass.config.elevation = 0, 180, 0
    entry = make_entry(**{CONF_ACTIVE_HOURS: True, CONF_ACTIVE_SUN: True})
    assert await setup_entry(hass, entry)

    await fire_tick(hass, freezer, 10)
    mock_fetch.assert_not_called()

    hass.config.longitude = 0
    await fire_tick(hass, freezer, 20)
    assert mock_fetch.call_count == 1

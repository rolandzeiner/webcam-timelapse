"""When an entry captures at all: around the clock, or within active hours.

A camera that shows nothing at night — a ski slope, a beach, a shop
front — fills half its archive with black frames that cost disk, a
playback that drags through them, and an export full of them.
Active hours leave those slots out at capture time instead.

The window is either two clock times at the home, read the same way as
the capture lights' window (so 22:00 to 06:00 runs across midnight), or
sunrise to sunset at the home's location, which moves with the seasons.
"""

from __future__ import annotations

from collections.abc import Mapping
from datetime import datetime, time, timedelta
from typing import Any, Final, Literal

from homeassistant.core import HomeAssistant
from homeassistant.helpers.sun import is_up
from homeassistant.util import dt as dt_util

from .const import (
    CAPTURE_SECOND_MIN,
    CONF_ACTIVE_END,
    CONF_ACTIVE_HOURS,
    CONF_ACTIVE_START,
    CONF_ACTIVE_SUN,
    DEFAULT_ACTIVE_END,
    DEFAULT_ACTIVE_START,
)
from .lights import in_window

SUN: Final = "sun"

type ActiveHours = tuple[time, time] | Literal["sun"] | None


def active_hours(config: Mapping[str, Any]) -> ActiveHours:
    """An entry's active hours: two clock times, ``SUN``, or None for always."""
    if not config.get(CONF_ACTIVE_HOURS):
        return None
    if config.get(CONF_ACTIVE_SUN):
        return SUN

    def _read(key: str, fallback: str) -> time:
        parsed = dt_util.parse_time(str(config.get(key) or ""))
        return parsed or time.fromisoformat(fallback)

    return (
        _read(CONF_ACTIVE_START, DEFAULT_ACTIVE_START),
        _read(CONF_ACTIVE_END, DEFAULT_ACTIVE_END),
    )


def grid_offset(interval_minutes: int, start: time | None) -> int:
    """Seconds after midnight UTC at which an interval's grid begins.

    Only intervals longer than an hour have a start time; the others run on
    the full hour.
    """
    if interval_minutes <= 60 or start is None:
        return 0
    return (start.hour * 3600 + start.minute * 60) % (interval_minutes * 60)


def captures_reach(
    window: tuple[time, time], interval_minutes: int, start: time | None
) -> bool:
    """Whether any capture falls into fixed active hours at some time of year.

    Above an hour the grid is in UTC and the window on the home's clock, so a
    long interval can miss it altogether. Asked for four days spread over the
    year: a window that is hit only in summer or only in winter time is
    unusual, not wrong.
    """
    day = dt_util.utcnow().replace(hour=0, minute=0, second=0, microsecond=0)
    first = day + timedelta(
        seconds=grid_offset(interval_minutes, start) + CAPTURE_SECOND_MIN
    )
    captures = [
        first + timedelta(days=days, minutes=minutes)
        for days in (0, 91, 182, 273)
        for minutes in range(0, 24 * 60, interval_minutes)
    ]
    # Up to an hour the captures run on the home's clock already.
    if interval_minutes > 60:
        captures = [dt_util.as_local(capture) for capture in captures]
    return any(in_window(capture.time(), *window) for capture in captures)


def is_active(hass: HomeAssistant, hours: ActiveHours, moment: datetime) -> bool:
    """Whether a capture tick at ``moment`` should save a frame.

    ``moment`` is when the tick fired, a few seconds past its slot (the
    entry's capture second). Clock times are judged in the home's time
    zone. ``SUN`` asks HA's sun helper whether the sun is above the horizon
    at the home's location, as the capture lights' night mode does: no
    dependency on ``sun.sun``, and a polar day or night simply means always
    or never.
    """
    if hours is None:
        return True
    if isinstance(hours, tuple):
        return in_window(dt_util.as_local(moment).time(), *hours)
    return is_up(hass, moment)

"""A camera entity from another integration as the picture source."""

from __future__ import annotations

import json
from collections.abc import Generator
from unittest.mock import AsyncMock, patch

import aiohttp
import pytest
import voluptuous as vol
from homeassistant.components.camera import Image
from homeassistant.config_entries import SOURCE_USER, ConfigEntryState
from homeassistant.const import (
    CONF_NAME,
    CONF_PASSWORD,
    CONF_URL,
    CONF_USERNAME,
    STATE_UNAVAILABLE,
)
from homeassistant.core import HomeAssistant
from homeassistant.data_entry_flow import FlowResultType, InvalidData
from homeassistant.exceptions import ConfigEntryAuthFailed, HomeAssistantError
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.update_coordinator import UpdateFailed

from custom_components.webcam_timelapse.capture import (
    FetchOutcome,
    body_digest,
    fetch_camera_frame,
)
from custom_components.webcam_timelapse.config_flow import (
    compute_unique_id,
    source_unique_id,
)
from custom_components.webcam_timelapse.const import (
    CONF_SOURCE_CAMERA,
    DOMAIN,
    FETCH_TIMEOUT_SECONDS,
    MAX_IMAGE_BYTES,
)

from .conftest import make_entry, make_jpeg, setup_entry
from .test_config_flow import URL, options_input, user_input

CAMERA = "camera.garten"


@pytest.fixture
def get_image(hass: HomeAssistant) -> Generator[AsyncMock]:
    """A camera in Home Assistant that answers with a picture."""
    hass.states.async_set(CAMERA, "idle")
    with patch(
        "custom_components.webcam_timelapse.capture.async_get_image",
        new_callable=AsyncMock,
        return_value=Image("image/jpeg", make_jpeg()),
    ) as mocked:
        yield mocked


def camera_input(entity_id: str = CAMERA, **overrides: object) -> dict[str, object]:
    """The setup form with a camera picked and the URL left empty."""
    form = user_input(**{CONF_SOURCE_CAMERA: entity_id, **overrides})
    del form[CONF_URL]
    return form


def register_camera(
    hass: HomeAssistant, object_id: str = "garten", platform: str = "generic"
) -> er.RegistryEntry:
    """A camera with a registry entry, which is what a rename needs."""
    # The fixture's camera has the name already, and would make this one "_2".
    hass.states.async_remove(f"camera.{object_id}")
    entity = er.async_get(hass).async_get_or_create(
        "camera", platform, f"id-{object_id}", suggested_object_id=object_id
    )
    hass.states.async_set(entity.entity_id, "idle")
    return entity


# --- fetching -------------------------------------------------------------


async def test_a_picture_from_the_camera_is_fresh(
    hass: HomeAssistant, get_image: AsyncMock
) -> None:
    result = await fetch_camera_frame(hass, CAMERA)

    assert result.outcome is FetchOutcome.FRESH
    assert result.raw == make_jpeg()
    get_image.assert_awaited_once_with(hass, CAMERA, timeout=FETCH_TIMEOUT_SECONDS)


async def test_the_same_picture_again_is_unchanged(
    hass: HomeAssistant, get_image: AsyncMock
) -> None:
    """A stopped camera is found the same way as behind a URL."""
    result = await fetch_camera_frame(
        hass, CAMERA, previous_digest=body_digest(make_jpeg())
    )

    assert result.outcome is FetchOutcome.UNCHANGED


@pytest.mark.parametrize("state", [None, STATE_UNAVAILABLE])
async def test_a_missing_or_unavailable_camera_is_not_asked(
    hass: HomeAssistant, get_image: AsyncMock, state: str | None
) -> None:
    if state is None:
        hass.states.async_remove(CAMERA)
    else:
        hass.states.async_set(CAMERA, state)

    with pytest.raises(UpdateFailed) as err:
        await fetch_camera_frame(hass, CAMERA)

    assert err.value.translation_key == "source_unavailable"
    get_image.assert_not_called()


@pytest.mark.parametrize(
    "error",
    [
        HomeAssistantError("Unable to get image"),
        # Another integration's login problem: its own prompt handles it.
        ConfigEntryAuthFailed("login"),
        aiohttp.ClientError("gone"),
        TimeoutError(),
        # Whatever its library raises and nobody there caught.
        KeyError("snapshot"),
    ],
)
async def test_a_failing_camera_is_an_update_failure(
    hass: HomeAssistant, get_image: AsyncMock, error: Exception
) -> None:
    get_image.side_effect = error

    with pytest.raises(UpdateFailed) as err:
        await fetch_camera_frame(hass, CAMERA)

    assert err.value.translation_key == "source_error"
    assert err.value.translation_placeholders is not None
    assert err.value.translation_placeholders["error"]


async def test_an_oversized_picture_is_refused(
    hass: HomeAssistant, get_image: AsyncMock
) -> None:
    get_image.return_value = Image("image/jpeg", b"x" * (MAX_IMAGE_BYTES + 1))

    with pytest.raises(UpdateFailed) as err:
        await fetch_camera_frame(hass, CAMERA)

    assert err.value.translation_key == "image_too_large"


# --- capturing ------------------------------------------------------------


async def test_captures_and_live_view_come_from_the_camera(
    hass: HomeAssistant, get_image: AsyncMock, mock_fetch: AsyncMock
) -> None:
    entry = make_entry(**{CONF_SOURCE_CAMERA: CAMERA})
    assert await setup_entry(hass, entry)
    coordinator = entry.runtime_data

    await coordinator.async_capture_now()
    assert coordinator.data["frame_count"] == 1

    before = coordinator.live_frame
    get_image.return_value = Image("image/jpeg", make_jpeg(seed=5))
    await coordinator.async_refresh_live_frame()

    assert coordinator.live_frame != before
    mock_fetch.assert_not_called()


async def test_setup_does_not_wait_for_the_camera(hass: HomeAssistant) -> None:
    """At a restart the other integration may load after this one."""
    entry = make_entry(**{CONF_SOURCE_CAMERA: CAMERA})

    assert await setup_entry(hass, entry)
    device = dr.async_entries_for_config_entry(dr.async_get(hass), entry.entry_id)[0]
    assert device.configuration_url is None


async def test_a_renamed_camera_is_followed(
    hass: HomeAssistant, get_image: AsyncMock
) -> None:
    source = register_camera(hass)
    entry = make_entry(
        **{CONF_SOURCE_CAMERA: source.entity_id},
        unique_id=source_unique_id(hass, {CONF_SOURCE_CAMERA: source.entity_id}),
    )
    assert await setup_entry(hass, entry)

    er.async_get(hass).async_update_entity(
        source.entity_id, new_entity_id="camera.terrasse"
    )
    await hass.async_block_till_done()

    assert entry.data[CONF_SOURCE_CAMERA] == "camera.terrasse"
    assert entry.state is ConfigEntryState.LOADED
    assert entry.runtime_data.source_camera == "camera.terrasse"
    # Still the same camera: adding it a second time has to be refused.
    assert entry.unique_id == source_unique_id(hass, entry.data)


async def test_another_change_to_the_camera_does_not_reload(
    hass: HomeAssistant, get_image: AsyncMock
) -> None:
    source = register_camera(hass)
    entry = make_entry(**{CONF_SOURCE_CAMERA: source.entity_id})
    assert await setup_entry(hass, entry)
    coordinator = entry.runtime_data

    er.async_get(hass).async_update_entity(source.entity_id, name="Garten hinten")
    await hass.async_block_till_done()

    assert entry.runtime_data is coordinator


async def test_diagnostics_name_the_camera(
    hass: HomeAssistant, hass_client, get_image: AsyncMock
) -> None:
    from pytest_homeassistant.components.diagnostics import (
        get_diagnostics_for_config_entry,
    )

    entry = make_entry(**{CONF_SOURCE_CAMERA: CAMERA})
    assert await setup_entry(hass, entry)

    diag = await get_diagnostics_for_config_entry(hass, hass_client, entry)

    assert CAMERA in json.dumps(diag["entry"]["data"])


# --- setup and reconfigure ------------------------------------------------


async def test_a_camera_can_be_picked_instead_of_a_url(
    hass: HomeAssistant, get_image: AsyncMock, mock_probe: AsyncMock
) -> None:
    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": SOURCE_USER}
    )
    result = await hass.config_entries.flow.async_configure(
        result["flow_id"],
        camera_input(advanced={CONF_USERNAME: "bob", CONF_PASSWORD: "pw"}),
    )
    await hass.async_block_till_done()

    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert result["data"][CONF_SOURCE_CAMERA] == CAMERA
    # The camera's own integration logs in; nothing here would use these.
    assert not {CONF_URL, CONF_USERNAME, CONF_PASSWORD} & set(result["data"])
    mock_probe.assert_not_called()


@pytest.mark.parametrize(
    "form",
    [
        pytest.param(user_input(**{CONF_SOURCE_CAMERA: CAMERA}), id="both"),
        pytest.param(
            {key: value for key, value in user_input().items() if key != CONF_URL},
            id="neither",
        ),
    ],
)
async def test_exactly_one_source_is_needed(
    hass: HomeAssistant,
    get_image: AsyncMock,
    mock_probe: AsyncMock,
    form: dict[str, object],
) -> None:
    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": SOURCE_USER}
    )
    result = await hass.config_entries.flow.async_configure(result["flow_id"], form)

    assert result["type"] is FlowResultType.FORM
    assert result["errors"] == {"base": "one_source"}


async def test_a_camera_without_a_picture_is_refused(
    hass: HomeAssistant, get_image: AsyncMock
) -> None:
    get_image.side_effect = HomeAssistantError("Camera is off")
    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": SOURCE_USER}
    )
    result = await hass.config_entries.flow.async_configure(
        result["flow_id"], camera_input()
    )

    assert result["errors"] == {"base": "camera_no_image"}


async def test_the_own_live_view_cannot_be_a_source(
    hass: HomeAssistant, get_image: AsyncMock
) -> None:
    """A timelapse of a timelapse camera would only copy it, a step behind."""
    own = register_camera(hass, "mountain_lake_live_view", DOMAIN)
    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": SOURCE_USER}
    )

    with pytest.raises((InvalidData, vol.Invalid)):
        await hass.config_entries.flow.async_configure(
            result["flow_id"], camera_input(own.entity_id)
        )


async def test_the_same_camera_twice_aborts(
    hass: HomeAssistant, get_image: AsyncMock
) -> None:
    source = register_camera(hass)
    make_entry(
        **{CONF_SOURCE_CAMERA: source.entity_id},
        unique_id=source_unique_id(hass, {CONF_SOURCE_CAMERA: source.entity_id}),
    ).add_to_hass(hass)

    result = await hass.config_entries.flow.async_init(
        DOMAIN, context={"source": SOURCE_USER}
    )
    result = await hass.config_entries.flow.async_configure(
        result["flow_id"], camera_input(source.entity_id)
    )

    assert result["type"] is FlowResultType.ABORT
    assert result["reason"] == "already_configured"


async def test_reconfigure_from_a_url_to_a_camera_and_back(
    hass: HomeAssistant,
    get_image: AsyncMock,
    mock_probe: AsyncMock,
    mock_fetch: AsyncMock,
) -> None:
    """The archive belongs to the entry, so it stays through the switch."""
    entry = make_entry(**{CONF_URL: URL, CONF_USERNAME: "bob", CONF_PASSWORD: "pw"})
    assert await setup_entry(hass, entry)

    result = await entry.start_reconfigure_flow(hass)
    result = await hass.config_entries.flow.async_configure(
        result["flow_id"], camera_input()
    )
    await hass.async_block_till_done()

    assert result["reason"] == "reconfigure_successful"
    assert entry.data[CONF_SOURCE_CAMERA] == CAMERA
    assert not {CONF_URL, CONF_USERNAME, CONF_PASSWORD} & set(entry.data)
    assert entry.unique_id == source_unique_id(hass, entry.data)
    assert entry.runtime_data.source_camera == CAMERA

    result = await entry.start_reconfigure_flow(hass)
    result = await hass.config_entries.flow.async_configure(
        result["flow_id"], user_input()
    )
    await hass.async_block_till_done()

    assert result["reason"] == "reconfigure_successful"
    assert entry.data[CONF_URL] == URL
    assert CONF_SOURCE_CAMERA not in entry.data
    assert entry.unique_id == compute_unique_id(URL)


async def test_reconfigure_to_another_camera_entity_aborts(
    hass: HomeAssistant, get_image: AsyncMock
) -> None:
    entry = make_entry(
        **{CONF_SOURCE_CAMERA: CAMERA},
        unique_id=source_unique_id(hass, {CONF_SOURCE_CAMERA: CAMERA}),
    )
    entry.add_to_hass(hass)
    hass.states.async_set("camera.other", "idle")

    result = await entry.start_reconfigure_flow(hass)
    result = await hass.config_entries.flow.async_configure(
        result["flow_id"], camera_input("camera.other")
    )

    assert result["reason"] == "unique_id_mismatch"


async def test_reconfigure_after_the_camera_was_set_up_again(
    hass: HomeAssistant, get_image: AsyncMock
) -> None:
    """The same entity id, but a new registry entry and so a new unique ID."""
    old = register_camera(hass)
    entry = make_entry(
        **{CONF_SOURCE_CAMERA: CAMERA},
        unique_id=source_unique_id(hass, {CONF_SOURCE_CAMERA: CAMERA}),
    )
    entry.add_to_hass(hass)
    before = entry.unique_id
    er.async_get(hass).async_remove(old.entity_id)
    assert register_camera(hass, platform="onvif").entity_id == CAMERA

    result = await entry.start_reconfigure_flow(hass)
    result = await hass.config_entries.flow.async_configure(
        result["flow_id"], camera_input()
    )
    # The entry was not set up, so the flow loads it; let that finish.
    await hass.async_block_till_done()

    assert result["reason"] == "reconfigure_successful"
    assert entry.unique_id != before
    assert entry.unique_id == source_unique_id(hass, {CONF_SOURCE_CAMERA: CAMERA})


async def test_reconfigure_to_a_camera_that_has_an_entry_aborts(
    hass: HomeAssistant, get_image: AsyncMock, mock_probe: AsyncMock
) -> None:
    make_entry(
        **{CONF_SOURCE_CAMERA: CAMERA},
        unique_id=source_unique_id(hass, {CONF_SOURCE_CAMERA: CAMERA}),
        entry_id="01OTHERENTRYID000000000000",
    ).add_to_hass(hass)
    entry = make_entry(**{CONF_URL: URL})
    entry.add_to_hass(hass)

    result = await entry.start_reconfigure_flow(hass)
    result = await hass.config_entries.flow.async_configure(
        result["flow_id"], camera_input()
    )

    assert result["reason"] == "already_configured"
    assert entry.data[CONF_URL] == URL


async def test_options_never_hold_the_camera(
    hass: HomeAssistant, get_image: AsyncMock, mock_fetch: AsyncMock
) -> None:
    entry = make_entry(**{CONF_SOURCE_CAMERA: CAMERA})
    entry.add_to_hass(hass)

    result = await hass.config_entries.options.async_init(entry.entry_id)
    assert CONF_SOURCE_CAMERA not in {str(key) for key in result["data_schema"].schema}
    result = await hass.config_entries.options.async_configure(
        result["flow_id"], options_input(**{CONF_NAME: "Garten"})
    )
    await hass.async_block_till_done()

    assert result["type"] is FlowResultType.CREATE_ENTRY
    assert CONF_SOURCE_CAMERA not in entry.options
    assert entry.data[CONF_SOURCE_CAMERA] == CAMERA

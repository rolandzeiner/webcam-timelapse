"""Lovelace resource registration."""

from __future__ import annotations

from http import HTTPStatus
from types import SimpleNamespace
from unittest.mock import AsyncMock, MagicMock, patch

import pytest
from homeassistant.core import CoreState, HomeAssistant
from homeassistant.setup import async_setup_component
from pytest_homeassistant.typing import ClientSessionGenerator

from custom_components.webcam_timelapse.card_registration import (
    URL_BASE,
    JSModuleRegistration,
)
from custom_components.webcam_timelapse.const import CARD_VERSION, DOMAIN

CARD_URL = f"{URL_BASE}/webcam-timelapse-card.js"


def lovelace(mode: str = "storage", items: list[dict] | None = None) -> SimpleNamespace:
    """A stand-in for HA's LovelaceData."""
    resources = MagicMock()
    resources.loaded = True
    resources.async_items = MagicMock(return_value=items or [])
    resources.async_create_item = AsyncMock()
    resources.async_update_item = AsyncMock()
    resources.async_delete_item = AsyncMock()
    return SimpleNamespace(resource_mode=mode, resources=resources)


@pytest.fixture
def http_hass(hass: HomeAssistant) -> HomeAssistant:
    """A hass whose http component accepts static path registration."""
    hass.http = MagicMock()  # type: ignore[attr-defined]
    hass.http.async_register_static_paths = AsyncMock()
    return hass


# --- card resource --------------------------------------------------------


async def test_registers_the_card_in_storage_mode(http_hass: HomeAssistant) -> None:
    registration = JSModuleRegistration(http_hass)
    registration.lovelace = lovelace()

    await registration.async_register()

    registration.lovelace.resources.async_create_item.assert_awaited_once_with(
        {"res_type": "module", "url": f"{CARD_URL}?v={CARD_VERSION}"}
    )


async def test_existing_resource_at_the_current_version_is_left_alone(
    http_hass: HomeAssistant,
) -> None:
    """Re-registering on every reload would bounce every open browser tab."""
    registration = JSModuleRegistration(http_hass)
    registration.lovelace = lovelace(
        items=[{"id": "1", "url": f"{CARD_URL}?v={CARD_VERSION}"}]
    )

    await registration.async_register()

    registration.lovelace.resources.async_create_item.assert_not_awaited()
    registration.lovelace.resources.async_update_item.assert_not_awaited()


async def test_stale_resource_is_updated(http_hass: HomeAssistant) -> None:
    registration = JSModuleRegistration(http_hass)
    registration.lovelace = lovelace(items=[{"id": "1", "url": f"{CARD_URL}?v=0.0.1"}])

    await registration.async_register()

    registration.lovelace.resources.async_update_item.assert_awaited_once_with(
        "1", {"res_type": "module", "url": f"{CARD_URL}?v={CARD_VERSION}"}
    )


async def test_yaml_mode_skips_resource_registration(
    http_hass: HomeAssistant,
) -> None:
    """YAML users add the resource themselves; fail closed rather than guess."""
    registration = JSModuleRegistration(http_hass)
    registration.lovelace = lovelace(mode="yaml")

    await registration.async_register()

    registration.lovelace.resources.async_create_item.assert_not_awaited()


async def test_missing_lovelace_still_mounts_the_bundle(
    http_hass: HomeAssistant,
) -> None:
    registration = JSModuleRegistration(http_hass)
    registration.lovelace = None

    await registration.async_register_path()
    await registration.async_register()

    http_hass.http.async_register_static_paths.assert_awaited_once()


async def test_the_bundle_is_not_served_without_http(hass: HomeAssistant) -> None:
    hass.http = None  # type: ignore[attr-defined]

    await JSModuleRegistration(hass).async_register_path()  # must not raise


async def test_legacy_mode_attribute_is_read(http_hass: HomeAssistant) -> None:
    """HA <= 2026.1 called it `mode`; 2026.2+ renamed it `resource_mode`."""
    registration = JSModuleRegistration(http_hass)
    registration.lovelace = SimpleNamespace(
        mode="storage", resources=lovelace().resources
    )

    await registration.async_register()

    registration.lovelace.resources.async_create_item.assert_awaited_once()


async def test_unregister_removes_only_our_resources(
    http_hass: HomeAssistant,
) -> None:
    registration = JSModuleRegistration(http_hass)
    registration.lovelace = lovelace(
        items=[
            {"id": "1", "url": f"{CARD_URL}?v={CARD_VERSION}"},
            {"id": "2", "url": "/other_integration/other-card.js"},
        ]
    )

    await registration.async_unregister()

    registration.lovelace.resources.async_delete_item.assert_awaited_once_with("1")


async def test_unregister_is_a_noop_in_yaml_mode(http_hass: HomeAssistant) -> None:
    registration = JSModuleRegistration(http_hass)
    registration.lovelace = lovelace(mode="yaml")

    await registration.async_unregister()

    registration.lovelace.resources.async_delete_item.assert_not_awaited()


async def test_waits_for_lovelace_resources_to_load(
    http_hass: HomeAssistant,
) -> None:
    """The resource collection is not loaded yet during early startup."""
    registration = JSModuleRegistration(http_hass)
    registration.lovelace = lovelace()
    registration.lovelace.resources.loaded = False

    with patch(
        "custom_components.webcam_timelapse.card_registration.async_call_later"
    ) as later:
        await registration.async_register()

    later.assert_called_once()
    registration.lovelace.resources.async_create_item.assert_not_awaited()


async def test_the_bundle_is_served_while_ha_is_starting(
    hass: HomeAssistant, hass_client_no_auth: ClientSessionGenerator
) -> None:
    """HA's web server answers before the started event, so the path must too.

    The resource of the last run already sends every dashboard to the bundle,
    and a page asks for it once: a 404 leaves the card out until a reload.
    """
    hass.set_state(CoreState.starting)
    assert await async_setup_component(hass, "http", {})
    assert await async_setup_component(hass, DOMAIN, {})
    client = await hass_client_no_auth()

    response = await client.get(CARD_URL)

    assert response.status == HTTPStatus.OK

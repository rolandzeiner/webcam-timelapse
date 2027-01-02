"""Lovelace resource registration."""

from __future__ import annotations

import asyncio
import importlib.util
import sys
from http import HTTPStatus
from types import ModuleType, SimpleNamespace
from typing import Any
from unittest.mock import AsyncMock, MagicMock

import pytest
from homeassistant.components.lovelace.resources import ResourceStorageCollection
from homeassistant.core import CoreState, HomeAssistant
from homeassistant.setup import async_setup_component
from pytest_homeassistant.typing import ClientSessionGenerator

from custom_components.webcam_timelapse import card_registration
from custom_components.webcam_timelapse.card_registration import (
    URL_BASE,
    JSModuleRegistration,
)
from custom_components.webcam_timelapse.const import CARD_VERSION, DOMAIN

from .conftest import make_entry, setup_entry

CARD_URL = f"{URL_BASE}/webcam-timelapse-card.js"


def lovelace(mode: str = "storage", items: list[dict] | None = None) -> SimpleNamespace:
    """A stand-in for HA's LovelaceData."""
    resources = MagicMock()
    resources.async_get_info = AsyncMock()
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


# HA reads the stored resource list when a client first asks for it, so at
# the end of a start it usually isn't loaded. The next three run against HA's
# own collection, with the read made slow enough to overlap.


def _stored_lovelace(
    hass: HomeAssistant, hass_storage: dict[str, Any], *urls: str
) -> ResourceStorageCollection:
    """Install HA's own resource collection over a stored, still unread list."""
    hass_storage["lovelace_resources"] = {
        "version": 1,
        "minor_version": 1,
        "key": "lovelace_resources",
        "data": {
            "items": [
                {"id": f"id{index}", "url": url, "type": "module"}
                for index, url in enumerate(urls)
            ]
        },
    }
    resources = ResourceStorageCollection(hass, MagicMock())
    read = resources.store._async_load

    async def _slow_read() -> Any:
        await asyncio.sleep(0.01)
        return await read()

    resources.store._async_load = _slow_read  # type: ignore[method-assign]
    hass.data["lovelace"] = SimpleNamespace(
        resource_mode="storage", resources=resources
    )
    return resources


def _sibling_registration(monkeypatch: pytest.MonkeyPatch, url_base: str) -> ModuleType:
    """Load card_registration.py a second time, as another integration would."""
    name = f"{card_registration.__name__}_sibling"
    spec = importlib.util.spec_from_file_location(name, card_registration.__file__)
    assert spec is not None and spec.loader is not None
    module = importlib.util.module_from_spec(spec)
    monkeypatch.setitem(sys.modules, name, module)
    spec.loader.exec_module(module)
    monkeypatch.setattr(module, "URL_BASE", url_base)
    return module


async def test_register_loads_the_stored_list(
    hass: HomeAssistant, hass_storage: dict[str, Any]
) -> None:
    """The first page opened after an update already gets the new URL."""
    resources = _stored_lovelace(
        hass, hass_storage, f"{CARD_URL}?v=0.0.0", "/other.js?v=1"
    )

    await JSModuleRegistration(hass).async_register()

    assert [item["url"] for item in resources.async_items()] == [
        f"{CARD_URL}?v={CARD_VERSION}",
        "/other.js?v=1",
    ]


async def test_register_keeps_a_sibling_update(
    hass: HomeAssistant,
    hass_storage: dict[str, Any],
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Two integrations registering at the same moment both keep their URL."""
    cards = [CARD_URL, "/sibling/webcam-timelapse-card.js"]
    resources = _stored_lovelace(
        hass, hass_storage, *(f"{card}?v=0.0.0" for card in cards)
    )
    sibling = _sibling_registration(monkeypatch, "/sibling")

    await asyncio.gather(
        JSModuleRegistration(hass).async_register(),
        sibling.JSModuleRegistration(hass).async_register(),
    )

    assert [item["url"] for item in resources.async_items()] == [
        f"{card}?v={CARD_VERSION}" for card in cards
    ]


async def test_a_camera_added_after_the_last_one_brings_the_card_back(
    hass: HomeAssistant, hass_storage: dict[str, Any], mock_fetch: AsyncMock
) -> None:
    """Without a restart: `async_setup` doesn't run a second time."""
    assert await async_setup_component(hass, "http", {})
    resources = _stored_lovelace(hass, hass_storage)
    first = make_entry()
    assert await setup_entry(hass, first)
    registered = [item["url"] for item in resources.async_items()]
    assert registered

    await hass.config_entries.async_remove(first.entry_id)
    await hass.async_block_till_done()
    assert resources.async_items() == []

    assert await setup_entry(hass, make_entry(entry_id="01TESTENTRYID0000000000001"))
    assert [item["url"] for item in resources.async_items()] == registered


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

"""Lovelace JS module registration for Webcam Timelapse.

Based on the HA developer community guide, but it reads the resource list
itself where the guide polls until something else has:
https://community.home-assistant.io/t/developer-guide-embedded-lovelace-card-in-a-home-assistant-integration/974909

Storage-vs-yaml detection — ground truth verified against HA core:

  * HA ≤ 2026.1: ``LovelaceData.mode: str``
    https://github.com/home-assistant/core/blob/2026.1.0/homeassistant/components/lovelace/__init__.py
  * HA ≥ 2026.2: ``LovelaceData.resource_mode: str`` (clean rename)
    https://github.com/home-assistant/core/blob/2026.2.0/homeassistant/components/lovelace/__init__.py

There is no version that ships both. ``_is_storage_mode`` reads
whichever attribute is set so the same code works on either side
of the rename. ``resources`` itself is a
``ResourceYAMLCollection | ResourceStorageCollection`` union; the
type-only import + ``cast`` below narrow it for the storage-only
mutation calls without a runtime dependency on the typed class
existing on every HA version.
"""

from __future__ import annotations

import asyncio
import logging
from pathlib import Path
from typing import TYPE_CHECKING, cast

# Compound ignore, same reasoning as LOVELACE_DATA below:
#   - attr-defined: HA 2026.8 moved StaticPathConfig into
#     homeassistant/components/http/server.py and re-imports it into the
#     http package root with a bare re-export marker and no ``__all__``. That
#     is an implicit re-export, which mypy --strict rejects
#     (no_implicit_reexport). Keep importing from the package root anyway:
#     it is the path HA core's own integrations use, it resolves at runtime
#     on every version from 2025.1 to 2026.8+, and .server does not exist
#     at all before 2026.8.
#   - unused-ignore: on HA <= 2026.7 there is no error to suppress, and
#     warn_unused_ignores (implied by --strict) would flip that into a
#     failure.
from homeassistant.components.http import (  # type: ignore[attr-defined,unused-ignore]
    StaticPathConfig,
)
from homeassistant.core import HomeAssistant
from homeassistant.util.hass_dict import HassKey

from .const import CARD_URL_BASE, CARD_VERSION

# Typed access to LovelaceData via the public HassKey HA exposes since
# 2024.x. The string fallback covers HA versions that pre-date the key.
try:
    # Compound ignore covers both:
    #   - attr-defined: HA versions before LOVELACE_DATA shipped
    #   - unused-ignore: HA versions where the symbol IS exported and
    #     local mypy would otherwise grumble that the ignore is unused.
    from homeassistant.components.lovelace.const import (  # type: ignore[attr-defined,unused-ignore]
        LOVELACE_DATA,
    )
except ImportError:  # pragma: no cover — fallback for HA before LOVELACE_DATA shipped
    LOVELACE_DATA = None  # type: ignore[assignment,unused-ignore]

# `lovelace.resources` is a union of ResourceYAMLCollection (read-only)
# and ResourceStorageCollection (exposes async_create_item /
# async_update_item / async_delete_item). _is_storage_mode gates the
# branches that need the storage shape; the cast() at each call site
# narrows the union for mypy. Type-only import — the symbol is only
# referenced in the cast string literal, never at runtime, so older HA
# installs without this submodule layout still work.
if TYPE_CHECKING:
    from homeassistant.components.lovelace.resources import (
        ResourceStorageCollection,
    )

_LOGGER = logging.getLogger(__name__)

URL_BASE = CARD_URL_BASE


# One lock for every integration that carries this module, so the key is the
# same in all of them: never rename it in one repo. See _async_load_resources.
_RESOURCES_LOCK: HassKey[asyncio.Lock] = HassKey("rz_lovelace_resources_lock")

JSMODULES: list[dict[str, str]] = [
    {
        "name": "Webcam Timelapse Card",
        "filename": "webcam-timelapse-card.js",
        "version": CARD_VERSION,
    },
]


class JSModuleRegistration:
    """Register JavaScript modules for Lovelace.

    Storage mode: resources are created/updated via the Lovelace resources API.
    YAML mode: users must add the resource manually — registration is skipped.
    """

    def __init__(self, hass: HomeAssistant) -> None:
        """Initialize the registrar."""
        self.hass = hass
        # Prefer the typed HassKey introduced in HA 2024.x; fall back to
        # the bare-string lookup on older HA versions.
        if LOVELACE_DATA is not None:
            self.lovelace = self.hass.data.get(LOVELACE_DATA)
        else:
            self.lovelace = self.hass.data.get("lovelace")

    async def async_register(self) -> None:
        """Register frontend resources."""
        if self.lovelace is not None and self._is_storage_mode():
            await self._async_load_resources()
            await self._async_register_modules()

    def _is_storage_mode(self) -> bool:
        """Read the LovelaceData storage-vs-yaml field.

        The field was renamed across HA versions:
          - HA ≤ 2026.1: ``mode``
          - HA ≥ 2026.2: ``resource_mode``
        Whichever is present, we read it; the other won't exist on
        that HA version. See the module docstring for source links.
        """
        assert self.lovelace is not None
        for attr in ("resource_mode", "mode"):
            value = getattr(self.lovelace, attr, None)
            if value is not None:
                return bool(value == "storage")
        return False

    async def async_register_path(self) -> None:
        """Register the static HTTP path that serves the JS bundle.

        The ``ha-lovelace-card`` skill's Rolldown config writes the bundle to
        ``custom_components/<domain>/www/<filename>``; serving that ``www``
        subdirectory under URL_BASE keeps the resource URL flat
        (``URL_BASE/<filename>``) — no ``/www`` segment in the URL the user
        copies onto their dashboard, and the JS file actually exists where
        Rolldown put it.

        Called from `async_setup`, never from the started event: a page asks
        for the bundle once, and a 404 leaves the card out until a reload.
        """
        # `http` is a soft dependency via manifest `after_dependencies`, so
        # it may not be loaded in the pytest env (the test package does not
        # bootstrap `http`). Skip instead of crashing when absent — production
        # installs always have it loaded.
        if getattr(self.hass, "http", None) is None:
            _LOGGER.debug("http component not available; not serving the card")
            return
        www_dir = Path(__file__).parent / "www"
        try:
            await self.hass.http.async_register_static_paths(
                [StaticPathConfig(URL_BASE, str(www_dir), False)]
            )
            _LOGGER.debug("Path registered: %s -> %s", URL_BASE, www_dir)
        except RuntimeError:
            _LOGGER.debug("Path already registered: %s", URL_BASE)

    async def _async_load_resources(self) -> None:
        """Have Lovelace read its stored resource list.

        HA reads it only when a client first asks for it. Waiting for that
        would give the first page opened after an update the old ``?v=`` URL,
        and with it the old card. HA doesn't guard the read against a second
        one at the same time: the later one puts the stored list back over
        whatever the first caller has changed since, hence the lock. It covers
        the integrations that carry this module, not a page that asks HA for
        the list at that moment.
        """
        assert self.lovelace is not None
        async with self.hass.data.setdefault(_RESOURCES_LOCK, asyncio.Lock()):
            await self.lovelace.resources.async_get_info()

    async def _async_register_modules(self) -> None:
        """Register or update JavaScript modules."""
        assert self.lovelace is not None
        # async_register() gates this method behind _is_storage_mode(),
        # so the resources collection is always the StorageCollection
        # variant. cast() tells mypy to treat the union as the narrow
        # type; runtime safety is the caller's _is_storage_mode() check.
        resources = cast("ResourceStorageCollection", self.lovelace.resources)
        _LOGGER.debug("Installing JavaScript modules")
        existing_resources = [
            r for r in resources.async_items() if r["url"].startswith(URL_BASE)
        ]
        for module in JSMODULES:
            url = f"{URL_BASE}/{module['filename']}"
            registered = False
            for resource in existing_resources:
                if self._get_path(resource["url"]) == url:
                    registered = True
                    if self._get_version(resource["url"]) != module["version"]:
                        _LOGGER.info(
                            "Updating %s to version %s",
                            module["name"],
                            module["version"],
                        )
                        await resources.async_update_item(
                            resource["id"],
                            {
                                "res_type": "module",
                                "url": f"{url}?v={module['version']}",
                            },
                        )
                    break
            if not registered:
                _LOGGER.info(
                    "Registering %s version %s", module["name"], module["version"]
                )
                await resources.async_create_item(
                    {
                        "res_type": "module",
                        "url": f"{url}?v={module['version']}",
                    }
                )

    def _get_path(self, url: str) -> str:
        """Extract path without version parameter."""
        return url.split("?")[0]

    def _get_version(self, url: str) -> str:
        """Extract version from URL query string."""
        parts = url.split("?")
        if len(parts) > 1 and parts[1].startswith("v="):
            return parts[1].replace("v=", "")
        return "0"

    async def async_unregister(self) -> None:
        """Remove Lovelace resources owned by this integration."""
        if self.lovelace is None or not self._is_storage_mode():
            return
        resources = cast("ResourceStorageCollection", self.lovelace.resources)
        for module in JSMODULES:
            url = f"{URL_BASE}/{module['filename']}"
            existing = [r for r in resources.async_items() if r["url"].startswith(url)]
            for resource in existing:
                await resources.async_delete_item(resource["id"])

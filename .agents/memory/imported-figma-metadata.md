---
name: Imported Figma metadata
description: Imported Figma Make archives may omit the metadata file referenced by their Vite config.
---

When a Figma Make project is imported without its `.figma/make/site.json`, keep the existing Figma-compatible Vite plugins but provide an empty typed configuration fallback so the standalone app can build.

**Why:** The archive can contain the app source without the environment-owned metadata directory.

**How to apply:** Check for missing Figma metadata during initial setup before changing the app structure or replacing its Vite configuration.
# Interactive Experiences

## Purpose

The portfolio's "興味を、かたちに。" section includes two browser-based interactive demonstrations. They are small, self-contained experiences that show practical engineering interests without requiring visitors to install software or connect external accounts.

## Shared constraints

- Both experiences run entirely in the browser.
- No account, API key, GitHub authorization, or backend is required.
- No user files are read, written, uploaded, or downloaded.
- No external service is called by the demo logic.
- The demos use sample data and must not present it as live project data.
- State is temporary and resets when the page is reloaded.
- All controls must be keyboard-operable and have accessible names.
- Respect `prefers-reduced-motion`.
- Keep the existing portfolio design tokens, typography, and responsive behavior.

## 01 — Packwiz Web Manager

### Goal

Demonstrate the core workflow of a Packwiz-style modpack manager using an in-memory virtual file system.

### Included interactions

- Browse a sample virtual file tree.
- Preview `pack.toml`, `index.toml`, a representative `mods/*.pw.toml` metadata file, and `README.md`.
- Search the sample mod list.
- Add a sample mod, remove an installed mod, and apply a sample version update.
- See the generated TOML preview and a short operation log.
- Reset all data to its initial sample state.

### Safety and scope boundaries

- The file system is an in-memory JavaScript data model only.
- Do not use File System Access API, local storage, IndexedDB, cookies, or service workers for persistence.
- Do not read local files or contact GitHub, Modrinth, or Packwiz APIs.
- Do not perform real downloads, commits, or filesystem writes.
- Clearly identify the environment as a sandbox and explain that reload resets it.
- Sample package metadata is illustrative, not a live catalog. Placeholder hashes and the reserved `.invalid` download URL are never used for downloads.

## 02 — UI Interaction Lab

### Goal

Let visitors test selected UI behavior and demonstrate the design decisions behind component layout and interaction.

### Included interactions

- Show normal content clipped by a bounded viewport.
- Demonstrate a dropdown that can extend beyond its immediate visual area.
- Provide an independently scrollable content region.
- Demonstrate visible keyboard focus and text input.
- Allow pausing a small motion example; honor the operating system's reduced-motion preference.

### Design principles

- Treat ordinary content as subject to its container's clipping boundary.
- Treat dropdown menus as an explicit overflow exception.
- Keep controls semantic and keyboard accessible.
- Avoid relying on hover as the only way to operate controls.
- Keep examples illustrative and explain what each one demonstrates.

## File organization

- `index.html`: entry cards under the "興味を、かたちに。" heading.
- `packwiz.html`: Packwiz sandbox.
- `ui-lab.html`: UI interaction demonstrations.
- `experiences.css`: styles for cards and standalone experience pages.
- `experiences.js`: isolated client-side demo behavior.

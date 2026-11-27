# openchamber-shortcuts

OpenChamber shortcut buttons: one click sends a frequent command/snippet to the current session. Work Status section only, no standalone panel.

## Screenshot

![Shortcuts status section](docs/screenshot-status.png)

## UI

- Shortcut buttons: each button shows only the description (e.g. `0-compare`), never the file name; sorted numeric-aware by description.
- Auto-send: bottom pill toggle, on = click sends at once, off = fills the input only; persisted in `localStorage`, on by default.
- `↻`: reloads snippets and commands, acknowledges on the result line (`Reloaded: N shortcuts`); hosts without title-bar controls fall back to the in-zone button.
- `Updated HH:MM:SS`: same style as the Git section; action feedback sits below it, red on failure.
- Limits: at most 100 buttons, labels truncated to 40 chars, bodies over 16000 chars skipped — skipped items are counted (`skipped N`) instead of rendered.

## Button sources (read-only, never managed here)

| Source | Path | Shows | Sends |
| ---- | ---- | ---- | ---- |
| Snippet library | `~/.config/opencode/snippet/*.md` | frontmatter `description` | body |
| Global commands | `~/.config/opencode/command\|commands/*.md` | `description`, else file name | `/name` |
| Project commands | `command/\|commands/\|.opencode/command\|commands/*.md` | same as above | `/name` |
| Draft starters | this repo's `.openchamber/project.json` `draftStarters` | description when matched, else the name | `/name` |

Example: `snippet/ci.md` with `description: 0-compare` → button shows `0-compare`, click sends the body.

Manage each at its own place (snippets/commands are md files, starters via Settings → Project); with none of them the zone shows `No shortcuts`.

## Data shape

| Field | Type | Meaning |
| ---- | ---- | ---- |
| `label` | `string` | button display (description) |
| `text` | `string` | content sent on click (body or `/name`) |
| `skipped` | `number` | items dropped by limits (oversize + over the 100 cap) |

## Install

Settings → Extensions → paste the Git URL to add:

```text
https://github.com/xcvsfsd/openchamber-shortcuts
```

For local development, install by folder path (`/home/liaoz/code/openchamber-shortcuts`).

Approve the `prompt` + `files` + `filesystem` capabilities (reads snippets and config). In the Work Status section list, enable “Shortcuts” and drag it below Git.

## Notes

- `openchamber.contributes.panel` keeps `id`/`name`/`icon` and omits `entry`: the extension has a status section only, no rail panel. Deleting the whole block breaks host manifest parsing (`missing-panel`) and the extension disappears from the list.
- The status zone re-reads snippets/commands every 30 s, and immediately on project switch.

## Dev / release

```bash
bun install --frozen-lockfile
bun run typecheck
bun run build
```

After changing `src/`, run `bun run build`, bump `package.json` version, and commit the built files (`status/main.js` + `status/index.html` must be committed — the host never builds).

Before release: `git status --porcelain status/` must be clean (changed `src/` without `build` never ships). Dependencies are pinned to exact versions (no `^`), upgraded by hand only; after an upgrade review the `@openchamber/sdk` diff (bridge code in `dist/host.js` first) and check for install hooks (no `preinstall`/`postinstall` in `scripts`).

## License

MIT

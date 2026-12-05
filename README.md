# openchamber-shortcuts

Shortcut buttons for your frequent prompts: one click sends a command or a snippet body into the current session. Lives in the Work Status area only — no standalone panel, nothing to configure inside.

## Screenshots

![Shortcuts with stack chips](docs/screenshot-chips.png)

![Stack filter in action](docs/screenshot-filter.gif)

## How it works

You already keep reusable texts as markdown files — opencode snippets and commands. This extension simply turns them into clickable buttons:

1. **You write files where they belong.** A snippet is `~/.config/opencode/snippet/anything.md` with a `description` in the frontmatter and the prompt text as the body. A command is the same kind of file in a `command`/`commands` folder — global or inside your project. Nothing new to learn; the table below lists every location.
2. **The extension reads them.** On load, on every project switch, automatically every 30 seconds, and whenever you press `↻` (it pulls the latest files from disk), it re-reads all those files and redraws the buttons. The plugin never edits, moves, or deletes your files — it is strictly read-only. No files, no buttons: the zone honestly says `No shortcuts`.
3. **You click, it lands in the session.** A snippet button sends its body text; a command button sends `/its-name`. The bottom **Auto-send** pill decides whether a click sends immediately (`On`) or just fills the input so you can edit first (`Off`). Each button shows a short preview on hover, and the result line under the timestamp tells you what happened (`Sent to session`, `Reloaded: N shortcuts`, …).

Two small details worth knowing: every visible button gets its own hue (positional golden-angle colors, so no two buttons share a color), sorted number-aware (`0, 1, 2, 10…`), and capped at 100 — anything over the limit (or an overlong text) is skipped and counted (`skipped N`), never silently sent half-cut. The timestamp line shows the per-source breakdown (`3 snippets + 2 commands`) so a count mismatch is self-explanatory: buttons are snippets + commands + draft starters, not snippets alone.

## UI

- Shortcut buttons: each button shows only the description (e.g. `0-compare`), never the file name; sorted numeric-aware by description; each button has its own distinct hue (positional, not name-hashed, so new buttons never collide).
- Auto-send: bottom pill toggle, on = click sends at once, off = fills the input only; persisted in `localStorage`, on by default. Every fill goes through `host.compose()` (session-free composer write, so a white sheet with no session yet still gets the text) with `prompt()` as fallback; send failures (`NO_SESSION`, `SESSION_BUSY`, `no-model`, …) fall back to a compose fill — the button never dead-ends, the hint appears only when both writes fail. Session state is tracked live (`onSession` + `onSessionLifecycle`), so a stale zone never swallows a click.
- `↻ Reload` (section title bar, same line as `Shortcuts`, flush right): pulls the latest snippets and commands from disk, acknowledges on the result line (`Reloaded: N shortcuts`). Host-rendered control, so it carries a bare `↻` glyph (schema has no tooltip field, host echoes the label). Hosts without `statusControls` fall back to the in-zone top-right button — one of the two is always visible.
- `+ New` (subtle green) and `Edit` (solid orange while on) share a right-aligned row. `+ New` creates a snippet without leaving the section — the name becomes the button, the text is what the button sends. Saved as a standard file in `~/.config/opencode/snippet/` (same bytes as a hand-written one), never overwrites an existing name.
- `Edit`: toggle edit mode — a click then loads the snippet into the form instead of sending it. While on, the button itself is solid orange (`#f59e0b`, dark text for contrast). The mode hint (`Edit mode: click a snippet to edit it`) is light-green (`#22c55e`, semibold) for contrast against the red error style. `Save snippet` rewrites the same file. Commands and draft starters stay read-only as before; removing a snippet is done by deleting its `.md` file (the host has no file-delete API).
- `Stack filter`: a divider line sits under the buttons and another under the chips, then one chip row (`All` + one chip per discovered tag), shown only when at least one file declares a `stack`. A tag is a frontmatter line — `stack: kotlin, compose` (or `stacks: [kotlin, android]`, case-insensitive). Untagged files are visible under every filter, so an untagged library behaves exactly as before. The choice is remembered per project directory; `+ New` prefills the tag with the active filter so the button lands in the current set, and `Edit` preserves the tag.
- `UPD HH:MM:SS · X snippets + Y commands`: same style as the Git section; the breakdown explains why the button count can exceed the snippet count (commands and draft starters add buttons too). Action feedback sits below it, red on failure, green for mode hints.

## Button sources (read-only, never managed here)

| Source | Path | Shows | Sends |
| ---- | ---- | ---- | ---- |
| Snippet library | `~/.config/opencode/snippet/*.md` | frontmatter `description` | body |
| Global commands | `~/.config/opencode/command\|commands/*.md` | `description`, else file name | `/name` |
| Project commands | `command/\|commands/\|.opencode/command\|commands/*.md` | same as above | `/name` |
| Draft starters | this repo's `.openchamber/project.json` `draftStarters` | description when matched, else the name | `/name` |

Example: `snippet/ci.md` with `description: 0-compare` → button shows `0-compare`, click sends the body.

Manage each at its own place (snippets/commands are md files, starters via Settings → Project); with none of them the zone shows `No shortcuts`.

## Stacks: per-project button sets

One library, many stacks: tag files and the zone shows only the current set. Example — a Kotlin file and a Python file side by side:

```markdown
---
description: "QA Compose"
stack: kotlin, compose
---
You are an independent QA auditor...
```

```markdown
---
description: "Review diff"
stack: python
---
Review the current diff ...
```

How it works:

1. **Tag format.** One frontmatter line: `stack: a, b` or `stacks: [a, b]`. Values are comma-separated, case-insensitive, stored lowercase (`Kotlin` = `kotlin`). No tag = the button is visible under every filter.
2. **Chips row.** `All` + one chip per discovered tag, sorted A–Z. The row appears only when at least one loaded file declares a tag — untagged libraries look exactly as before, zero new UI.
3. **Filtering.** Applies before render to snippets and commands alike; untagged buttons always pass. The timestamp counts what is shown (`· 2 snippets + 1 commands`), and a vanished tag (file deleted or untagged) silently falls back to `All` instead of an empty grid.
4. **Memory.** The active chip is saved per project directory (`localStorage`, same try-wrapped pattern as Auto-send for blocked storage). Kotlin project keeps `kotlin`, Python project keeps `python` — that is the "own sets per session" from the request, keyed by the host's session scope (directory).
5. **Creating and editing.** `+ New` prefills the tag field with the active filter, so the button lands in the current set instead of leaking into all others. `Edit` loads the file's tags into the same field and writes them back — the tag survives a rewrite. Commands and draft starters stay read-only; give them tags by editing their `.md` files by hand.
6. **Limits.** Tags never affect what is sent (only the body or `/name` goes to the session), never touch paths or capabilities, and never bypass the 100-button cap — filtering happens after load, before render.

## Data shape

| Field | Type | Meaning |
| ---- | ---- | ---- |
| `label` | `string` | button display (description) |
| `text` | `string` | content sent on click (body or `/name`) |
| `stacks` | `string[]` | optional filter tags from frontmatter `stack` (empty = visible under every filter) |
| `skipped` | `number` | items dropped by limits (oversize + over the 100 cap) |

## Install

Settings → Extensions → paste the Git URL to add:

```text
https://github.com/CITY7Z7/openchamber-shortcuts
```

For local development, install by folder path (your local clone of this repo).

Approve the `prompt` + `files` + `filesystem` capabilities (reads snippets and config). In the Work Status section list, enable “Shortcuts” and drag it below Git.

To update to a newer version from GitHub: Settings → Extensions offers **Update** once the origin has a higher `version` than your installed copy — after updating, the section reloads itself, nothing to reconfigure.

## Notes

- `openchamber.contributes.panel` keeps `id`/`name`/`icon` and omits `entry`: the extension has a status section only, no rail panel. Deleting the whole block breaks host manifest parsing (`missing-panel`) and the extension disappears from the list.
- The catalog card says “No panel” — that means no rail page, which is correct: what you see on the right is the Work Status **section** titled “Shortcuts”, not a rail panel.
- The status zone re-reads snippets/commands every 30 s, and immediately on project switch.

## Changelog

- **0.9.4** — Reload back in the section title bar (same line as `Shortcuts`, flush right), as it was before 0.7.1: host-rendered `↻` control via `setStatusControls`/`onStatusControl`, re-published on project switch; the in-zone top-right button stays as fallback for hosts without `statusControls`. Also fixed flex rows ignoring `hidden` (`.top`/`.grid` now have `[hidden]` rules).
- **0.9.3** — Layout polish: Reload flush to the top-right corner; dividers above and below the filter chips (darker line, hidden together with the chips when untagged); `+ New`/`Edit` row right-aligned; timestamp shortened to `UPD HH:MM:SS`.
- **0.9.2** — Zone layout: `↻ Reload` moved to the top-right; a divider line separates the buttons from the filter chips (both hidden when nothing is tagged); `+ New` is subtly green; `Edit` turns solid orange (`#f59e0b`, dark text for contrast) while edit mode is on.
- **0.9.1** — White-sheet fix, final: fills now go through `host.compose()` (session-free composer write) with `prompt()` as fallback for older hosts; `NO_SESSION`/`SESSION_BUSY`/non-`sent` on send fall back to a compose fill, so a click always lands the text and the hint appears only when both writes fail. The host's own "Open a session first." toast (host chrome, not our line) no longer has a case to appear on.
- **0.9.0** — Per-stack button sets (variant A): optional frontmatter `stack: kotlin, compose` (or `stacks: [...]`, case-insensitive) on snippets and commands; a chips row (`All` + tags, hidden when nothing is tagged) filters the grid; untagged files always pass. Choice persisted per project directory, `+ New` prefills the active tag, `Edit` preserves it. `stacks` added to the data shape.
- **0.8.0** — Fixed dead clicks in a fresh chat (live `onSession`/`onSessionLifecycle` tracking + optimistic `host.prompt()` instead of blocking on a stale `hasSession`; `NO_SESSION` still hints, never crashes). Distinct color per button (positional golden-angle `colorByIndex`, old name-hash `colorFor` kept for compatibility). Edit-mode hint in light-green (`#22c55e`, `.res.ok`). Timestamp and reload lines show the per-source breakdown (`X snippets + Y commands`) to explain count mismatches (buttons = snippets + commands + draft starters).
- **0.7.1** — Reload without hover hints: title-bar control removed (host echoes its label, schema has no tooltip field), in-zone button keeps its `↻ Reload` caption with no tooltip.
- **0.7.0** — Removed `Delete` (host has no file-delete API; emptying the file was a crutch). `Edit` keeps rewriting the file in place; removal = delete the `.md` by hand.
- **0.6.0** — `Edit` mode: change a snippet's name/text without leaving the section (same file rewritten in place).
- **0.5.0** — `+ New`: create snippets from inside the section (standard `~/.config/opencode/snippet/` files, no overwrite).
- **0.4.0** — Full English UI (buttons, hints, README, screenshot). Security hardening: file-name validation against traversal, caps of 100 buttons / 40-char labels / 16000-char bodies with a `skipped` counter, CSP meta on the status page, generic error messages (details go to the console only), dependencies pinned to exact versions.
- **0.3.0 and earlier** — see git history.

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

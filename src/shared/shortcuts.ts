// Shortcut sources (read-only, never managed here):
// 1. opencode snippet library ~/.config/opencode/snippet/*.md — button sends the body, shows description
// 2. opencode custom commands (global command/commands + project command/commands/.opencode/*) — shows description, sends /name
// 3. this repo's .openchamber/project.json draftStarters — shows description when matched, else the name, sends /name
import { HostRequestError, type HostClient } from '@openchamber/sdk';

export type Shortcut = { label: string; text: string; file?: string; stacks?: string[] };

export type ShortcutData = {
  snippets: Shortcut[];
  commands: Shortcut[];
  hint: string;
  skipped: number;
};

// Path constants: one global snippet dir, commands split into global + project groups
const GLOBAL_SNIPPET_DIR = '~/.config/opencode/snippet';
const GLOBAL_COMMAND_DIRS = [
  '~/.config/opencode/command',
  '~/.config/opencode/commands',
] as const;
const PROJECT_COMMAND_DIRS = [
  'command',
  'commands',
  '.opencode/command',
  '.opencode/commands',
] as const;
const DRAFT_STARTERS_PATH = '.openchamber/project.json';
const MAX_DRAFT_STARTERS = 30;

// UI limits (grounded in SDK constants: GUEST_COMPOSE_TEXT_MAX=16000,
// GUEST_ACTION_LABEL_MAX=40; industry: toolbars keep ≤50–100 visible buttons)
export const MAX_SHORTCUTS_TOTAL = 100;
export const MAX_LABEL_LEN = 40;
export const MAX_TEXT_LEN = 16_000;

// Label is display-only → truncate with …, never changes semantics.
// How it works: pure string cut, no host calls; the full text still goes to the session.
export const truncateLabel = (label: string): string =>
  label.length <= MAX_LABEL_LEN ? label : `${label.slice(0, MAX_LABEL_LEN - 1)}…`;

// Button border/background color.
//
// Why two functions:
// - `colorFor(label)` — stable hash color (same label = same color forever).
//   With a 7-color palette collisions are inevitable (pigeonhole principle:
//   8 buttons already guarantee a repeat), so it can NOT give "all different".
// - `colorByIndex(index)` — positional color on the golden angle (137.508°).
//   Consecutive buttons land far apart on the hue wheel, so N rendered buttons
//   always get N visually distinct hues (up to MAX_SHORTCUTS_TOTAL=100).
//   Trade-off: inserting a button in the middle shifts later hues (colors are
//   positional, not bound to the label). For a toolbar where "all different"
//   matters more than "always the same", positional wins — hence the UI uses it.
//
// Both return any CSS color string; the UI tints it via
// `color-mix(in srgb, <c> 16%, transparent)` so it stays readable in light/dark themes.
const PALETTE = ['#3b82f6', '#8b5cf6', '#22c55e', '#f59e0b', '#ef4444', '#06b6d4', '#ec4899'];
export const colorFor = (label: string): string => {
  let h = 0x811c9dc5;
  const bytes = new TextEncoder().encode(label);
  for (const b of bytes) {
    h ^= b;
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return PALETTE[h % PALETTE.length] as string;
};

// Positional distinct color: index is the button's place in the sorted render order.
// Uses HSL with fixed saturation/lightness tuned for border visibility on both
// themes; hue spreads by the golden angle so neighbours never look alike.
export const colorByIndex = (index: number): string => {
  const hue = (index * 137.508) % 360;
  return `hsl(${hue.toFixed(1)} 70% 45%)`;
};

// Sort by display name (description), numeric-aware (e.g. 0/1/2/10/11)
export const sortByLabel = (list: Shortcut[]): Shortcut[] =>
  [...list].sort((a, b) => a.label.localeCompare(b.label, 'en', { numeric: true }));

// Take description from frontmatter, null when absent
const frontDescription = (content: string): string | null => {
  const m = content.match(/^---\s*\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return null;
  const line = m[1].split('\n').find((l) => /^\s*description\s*:/.test(l));
  if (!line) return null;
  return line.replace(/^\s*description\s*:\s*/, '').replace(/^["']|["']$/g, '').trim() || null;
};

// Strip frontmatter, keep the body
const bodyOf = (content: string): string =>
  content.replace(/^---\s*\r?\n[\s\S]*?\r?\n---\s*\r?\n?/, '').trim();

// Optional per-stack sets (variant A): a snippet/command declares its stack(s)
// via a frontmatter `stack`/`stacks` line, e.g. `stack: kotlin, compose`.
// How it works: one line, comma-separated, case-insensitive; the bracket form
// `stacks: [kotlin, android]` is accepted too (outer brackets/quotes are
// stripped, then the value is split on commas). No key → `[]`, meaning the
// button is visible under every filter (backward compatible: an untagged
// library behaves exactly as before and the chips row stays hidden).
const stackOf = (content: string): string[] => {
  const m = content.match(/^---\s*\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return [];
  const line = m[1].split('\n').find((l) => /^\s*stacks?\s*:/.test(l));
  if (!line) return [];
  const raw = line.replace(/^\s*stacks?\s*:\s*/, '').replace(/^["']|["']$/g, '').trim();
  if (!raw) return [];
  const inner = raw.replace(/^\[|\]$/g, '');
  const seen = new Set<string>();
  for (const part of inner.split(',')) {
    const s = part.replace(/^["']|["']$/g, '').trim().toLowerCase();
    if (s) seen.add(s);
  }
  return [...seen];
};

// Filter helper (pure, unit-tested): empty `active` = "All", no filtering.
// Untagged shortcuts (`stacks` empty/undefined) always pass — the feature is opt-in.
export const filterByStack = (list: Shortcut[], active: string): Shortcut[] => {
  const a = active.trim().toLowerCase();
  if (!a) return list;
  return list.filter((s) => !s.stacks || s.stacks.length === 0 || s.stacks.includes(a));
};

// Distinct stacks across a list, sorted — feeds the filter chips row.
export const allStacks = (list: Shortcut[]): string[] =>
  [...new Set(list.flatMap((s) => s.stacks ?? []))].sort((x, y) => x.localeCompare(y, 'en'));

// Filename check: single-level .md names only, blocks directory traversal (host is trusted, defense in depth)
// shortcut: filename check only, no full path normalization; `..` semantics stay with the host's BAD_PATH
export const isSafeMdName = (name: string): boolean => {
  if (name.length < 4 || name.length > 255) return false;
  if (!name.endsWith('.md')) return false;
  if (name.includes('/') || name.includes('\\') || name.includes('\0')) return false;
  return true;
};

// List .md filenames in a dir, empty on error (missing dir falls into the hint branch)
const listMd = async (host: HostClient, dir: string): Promise<string[]> => {
  try {
    const { entries } = await host.listDir(dir);
    return entries.filter((e) => e.kind === 'file' && isSafeMdName(e.name)).map((e) => e.name);
  } catch {
    return [];
  }
};

// Read a text file, null when unreadable
const readText = async (host: HostClient, path: string): Promise<string | null> => {
  try {
    const { content } = await host.readFile(path);
    return content;
  } catch {
    return null;
  }
};

// Snippet file bytes: identical to a hand-written library file.
// `stacks` (optional) adds a `stack: a, b` line so Edit mode never drops the tag.
// The stack line is display-only filter metadata — it never affects the sent text.
export const buildSnippetFile = (label: string, body: string, stacks: string[] = []): string => {
  const clean = [...new Set(stacks.map((s) => s.trim().toLowerCase()).filter(Boolean))];
  const stackLine = clean.length ? `stack: ${clean.join(', ')}\n` : '';
  return `---\ndescription: "${label.replace(/"/g, '').trim()}"\n${stackLine}---\n${body.trim()}\n`;
};

// Save a user-typed snippet into the standard library; never overwrites.
// into: edit an existing file in place (keeps its name) instead of creating one.
// rawStacks: optional comma-separated tags (`kotlin, android`); stored normalized.
export const saveSnippet = async (
  host: HostClient,
  rawName: string,
  rawBody: string,
  say: (t: string, bad?: boolean) => void,
  into?: string,
  rawStacks = '',
): Promise<boolean> => {
  const label = rawName.trim();
  const body = rawBody.trim();
  if (!label) {
    say('Name the button first', true);
    return false;
  }
  if (!body) {
    say('Snippet text is empty', true);
    return false;
  }
  if (body.length > MAX_TEXT_LEN) {
    say(`Snippet too long (max ${MAX_TEXT_LEN} chars)`, true);
    return false;
  }
  const file = label.endsWith('.md') ? label : `${label}.md`;
  if (!isSafeMdName(file)) {
    say('Bad name: avoid / and \\', true);
    return false;
  }
  const path = into ?? `${GLOBAL_SNIPPET_DIR}/${file}`;
  if (!into) {
    try {
      const st = await host.stat(path);
      if (st.kind !== 'missing') {
        say('A snippet with this name already exists', true);
        return false;
      }
    } catch { /* stat failed: let writeFile decide */ }
  }
  const stacks = [...new Set(rawStacks.split(',').map((s) => s.trim().toLowerCase()).filter(Boolean))];
  try {
    await host.writeFile(path, buildSnippetFile(label, body, stacks));
  } catch (e) {
    if (!isHostError(e)) {
      say('Request failed');
      console.debug(e);
      return false;
    }
    say(`Save failed: ${e.code}`, true);
    return false;
  }
  return true;
};

// Full (untruncated) label + body + stacks for the editor; null when unreadable or empty
export const readSnippet = async (host: HostClient, file: string): Promise<{ label: string; body: string; stacks: string[] } | null> => {
  const c = await readText(host, file);
  if (c === null) return null;
  const body = bodyOf(c);
  if (!body) return null;
  const name = file.split('/').pop()?.replace(/\.md$/, '') ?? file;
  return { label: frontDescription(c) ?? name, body, stacks: stackOf(c) };
};

// Full data load: merges THREE independent sources, so button count ≠ snippet count.
// Why "6 buttons but 5 snippets" (bug #5): buttons = snippets + commands + draftStarters.
// A single extra command file (global `~/.config/opencode/command/*.md`, project
// `command|commands|.opencode/*`) or one `draftStarters` entry in
// `.openchamber/project.json` adds exactly one more button. Other divergences:
// - empty-body files are skipped (button would send nothing),
// - oversize bodies (>MAX_TEXT_LEN) are counted in `skipped`, never rendered,
// - identical bodies/commands dedupe via `seen` (same text twice = one button),
// - merged list is capped at MAX_SHORTCUTS_TOTAL (overflow counted in `skipped`).
// Diagnostics: the UI prints `snippets X + commands Y` next to the timestamp,
// so the user can see which source contributed the extra button(s).
export const loadShortcuts = async (host: HostClient, projectDir: string | null): Promise<ShortcutData> => {
  const snippets: Shortcut[] = [];
  const commands: Shortcut[] = [];
  const seen = new Set<string>();
  let skipped = 0;
  // filename → display name: lets draftStarters resolve descriptions
  const descByName = new Map<string, string>();

  // 1. snippet library: sends the body (oversize bodies are skipped — the SDK would cut at GUEST_COMPOSE_TEXT_MAX anyway)
  for (const f of await listMd(host, GLOBAL_SNIPPET_DIR)) {
    const c = await readText(host, `${GLOBAL_SNIPPET_DIR}/${f}`);
    if (c === null) continue;
    const body = bodyOf(c);
    if (!body) continue;
    if (body.length > MAX_TEXT_LEN) {
      skipped += 1;
      continue;
    }
    const name = f.replace(/\.md$/, '');
    const label = truncateLabel(frontDescription(c) ?? name);
    const key = `snip:${body}`;
    if (seen.has(key)) continue;
    seen.add(key);
    snippets.push({ label, text: body, file: `${GLOBAL_SNIPPET_DIR}/${f}`, stacks: stackOf(c) });
    descByName.set(name, label);
  }

  // 2. opencode commands: global + project, shows description, sends /name
  const cmdDirs = projectDir ? [...GLOBAL_COMMAND_DIRS, ...PROJECT_COMMAND_DIRS] : [...GLOBAL_COMMAND_DIRS];
  for (const d of cmdDirs) {
    for (const f of await listMd(host, d)) {
      const c = await readText(host, `${d}/${f}`);
      if (c === null) continue;
      const name = f.replace(/\.md$/, '');
      const label = truncateLabel(frontDescription(c) ?? name);
      descByName.set(name, label);
      const key = `cmd:/${name}`;
      if (seen.has(key)) continue;
      seen.add(key);
      commands.push({ label, text: `/${name}`, stacks: stackOf(c) });
    }
  }

  // 3. this repo's draftStarters: description when matched, else the name (sorted together afterwards)
  if (projectDir) {
    try {
      const { content } = await host.readFile(DRAFT_STARTERS_PATH);
      const cfg = JSON.parse(content) as { draftStarters?: { type?: string; name?: string }[] };
      if (Array.isArray(cfg.draftStarters)) {
        for (const s of cfg.draftStarters.slice(0, MAX_DRAFT_STARTERS)) {
          if (typeof s?.name !== 'string' || !s.name) continue;
          if (`/${s.name}`.length > MAX_TEXT_LEN) {
            skipped += 1;
            continue;
          }
          const key = `cmd:/${s.name}`;
          if (seen.has(key)) continue;
          seen.add(key);
          commands.unshift({ label: truncateLabel(descByName.get(s.name) ?? s.name), text: `/${s.name}`, stacks: [] });
        }
      }
    } catch { /* no file: the two groups above still apply */ }
  }

  // Total cap: cut along the merged sort order so the display order is preserved
  const snippetRefs = new Set(snippets);
  const merged = sortByLabel([...snippets, ...commands]);
  const kept = merged.slice(0, MAX_SHORTCUTS_TOTAL);
  skipped += merged.length - kept.length;
  const sorted = {
    snippets: kept.filter((s) => snippetRefs.has(s)),
    commands: kept.filter((s) => !snippetRefs.has(s)),
  };
  const total = sorted.snippets.length + sorted.commands.length;
  const hint = total === 0
    ? 'No shortcuts: put snippets in ~/.config/opencode/snippet/*.md, commands in command/ or draftStarters'
    : 'From opencode snippets/commands and repo draftStarters; manage them where they live';
  return { ...sorted, hint, skipped };
};

// One-click send to the current session; never creates one, never dead-ends.
// autoSend=true: send:true sends at once; false: fills the input only (bottom toggle).
//
// How it works, step by step:
// 1. `hasSession` is only a HINT from `onReady`/`onSession` (may be stale —
//    e.g. the user opened a new chat after the zone loaded). So we NEVER block
//    on it: we always try the host and let the host be the source of truth.
// 2. Two different host calls do the writing, and they are NOT equivalent:
//    - `prompt({text})` (fill) and `prompt({text, send:true})` (send) both
//      require an OPEN SESSION. White sheet = no session object yet → the host
//      answers NO_SESSION and paints its own "Open a session first." toast.
//      That toast is host chrome, not our result line — hence the recurring
//      complaint "I see a message" even after the 0.8.0 fix.
//    - `compose({text, mode:'replace'})` writes the chat composer through the
//      input store (`useInputStore.setPendingInputText`). It does not send and
//      is NOT listed under NO_SESSION — it is the session-free path that lands
//      text on a white sheet. Same `prompt` capability, no re-approval.
//    So every fill goes through `compose` first, with `prompt` as a fallback
//    for older hosts that do not know `compose` (UNSUPPORTED).
// 3. Send path (`send:true`) tries auto-send first; when there is no session
//    (NO_SESSION), the session is busy (SESSION_BUSY), or the host answers
//    anything but `sent` (`no-model`, `skipped`, …), we fall back to a compose
//    fill — the text still lands in the box. A dead-end hint appears only when
//    compose AND prompt both fail.
// 4. Errors: other host codes surface as text, unknown errors go to console
//    only (the zone must never leak internals).
export const fire = async (
  host: HostClient,
  text: string,
  say: (t: string) => void,
  hasSession?: boolean,
  autoSend = true,
): Promise<void> => {
  void hasSession; // hint only, kept for call-site compatibility; the host decides below
  // Session-free fill: compose writes the composer input even with no session.
  // Falls back to prompt-fill for hosts that do not know compose yet.
  const fill = async (): Promise<boolean> => {
    try {
      await host.compose({ text, mode: 'replace' });
      return true;
    } catch {
      try {
        await host.prompt({ text });
        return true;
      } catch {
        return false;
      }
    }
  };
  // Off: fill the input only, never auto-send
  if (!autoSend) {
    say((await fill()) ? 'Filled into input, not sent' : 'Open or create a session first');
    return;
  }
  // On: try auto-send first, fall back to fill on failure
  try {
    const r = await host.prompt({ text, send: true });
    if (r.sent === 'sent') {
      say('Sent to session');
      return;
    }
    say((await fill()) ? `Not sent directly (${r.sent}), filled into input` : 'Open or create a session first');
  } catch (e) {
    if (!isHostError(e)) {
      say('Request failed');
      console.debug(e);
      return;
    }
    if (e.code === 'NO_SESSION' || e.code === 'SESSION_BUSY') {
      // White sheet (no session yet) or a busy session: sending is impossible,
      // but the text must still land in the box — that was the recurring bug.
      if (await fill()) {
        say(e.code === 'NO_SESSION' ? 'Filled into input, not sent (no session yet)' : 'Session busy — filled into input for later');
      } else {
        say('Open or create a session first');
      }
      return;
    }
    say(`${e.code}`);
  }
};

// Error normalization: host errors surface their code (a known enum), the rest goes to the console only
const isHostError = (e: unknown): e is HostRequestError => e instanceof HostRequestError;

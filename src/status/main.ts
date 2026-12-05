// Work Status shortcut zone: commands + snippets, click to send, bottom pill toggles auto-send.
// The title bar holds the reload button; older hosts without title controls fall back to the in-zone button.
import { connectHost } from '@openchamber/sdk';
import { applyHostReady } from '@openchamber/sdk/ui';
import { loadShortcuts, readSnippet, saveSnippet, fire, colorByIndex, sortByLabel, filterByStack, allStacks } from '../shared/shortcuts.ts';

const host = connectHost();

// Header Reload lives in the section title bar (same line as "Shortcuts",
// flush right) on hosts with `statusControls`; the handler must register
// synchronously, before any await, or host events are missed.
host.onStatusControl((e) => {
  if (e.id === 'refresh') void refreshNow();
});

// —— Constants ——
const AUTO_KEY = 'oc-shortcuts-autosend'; // bottom toggle persistence, on by default
const REFRESH_INTERVAL_MS = 30_000; // status zone re-reads snippets/commands every 30 s

const root = document.querySelector<HTMLElement>('#root');
if (!root) throw new Error('Missing #root');

root.innerHTML = `<style>
body{margin:0;font:13px/1.5 system-ui,sans-serif}
#root{padding:2px 4px;display:flex;flex-direction:column;gap:6px}
.grid{display:flex;flex-wrap:wrap;gap:6px}
button{padding:4px 10px;font-size:13px;border:1px solid var(--oc-border,#8888);border-radius:8px;color:var(--oc-fg,inherit);font-weight:700;cursor:pointer}
button:disabled{opacity:.5}
button[hidden]{display:none}
.bar{display:flex;align-items:center;gap:8px}
.cap{display:inline-flex;align-items:center;gap:8px;font-size:12px;opacity:.9;user-select:none}
.pill{position:relative;width:38px;height:20px;padding:0;border-radius:999px;border:1px solid var(--oc-border,#8888);background:color-mix(in srgb,currentColor 12%,transparent);cursor:pointer}
.pill .knob{position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;background:currentColor;opacity:.55;transition:left .15s,opacity .15s}
.pill.on{border-color:var(--primary,#3574f0)}
.pill.on .knob{left:20px;background:var(--primary,#3574f0);opacity:1}
.ref{padding:2px 8px;font-size:12px;font-weight:400;background:var(--oc-elevated,inherit)}
.ref[aria-pressed="true"]{border-color:var(--primary,#3574f0);font-weight:700}
.ref.go{border-color:#22c55e;background:color-mix(in srgb,#22c55e 14%,transparent)}
#b-edit[aria-pressed="true"]{border-color:#f59e0b;background:#f59e0b;color:#201500}
.top{display:flex;justify-content:flex-end;margin:-2px -4px 2px}
.top[hidden]{display:none}
.grid[hidden]{display:none}
.row-r{display:flex;justify-content:flex-end;flex-wrap:wrap;gap:6px}
.row-r[hidden]{display:none}
.div{height:1px;background:var(--oc-border,#8888);opacity:1}
.div[hidden]{display:none}
.fld{display:flex;flex-direction:column;gap:6px}
.fld[hidden]{display:none}
.fld input,.fld textarea{font:inherit;font-size:12px;padding:4px 8px;border:1px solid var(--oc-border,#8888);border-radius:8px;background:var(--oc-elevated,inherit);color:inherit;resize:vertical}
.mut{font-size:12px;opacity:.7}
.t{white-space:normal;word-break:break-all;font-size:11px;opacity:.75;font-variant-numeric:tabular-nums}
.res{white-space:normal;word-break:break-all;font-size:11px;opacity:.75}
.res.bad{color:#f87171;opacity:1}
.res.ok{color:#22c55e;opacity:1;font-weight:600}
</style>
<div class="top" id="toprow"><button class="ref" id="b-refresh" hidden>↻ Reload</button></div>
<div class="grid" id="g"></div>
<div class="div" id="div1" hidden></div>
<div class="grid" id="chips" hidden></div>
<div class="div" id="div2" hidden></div>
<div class="bar"><span class="cap" title="On: a button click sends to the session at once; off: fills the input only">Auto-send<button class="pill on" id="autosend" role="switch" aria-checked="true" aria-label="Auto-send"><span class="knob"></span></button></span><span class="mut" id="modehint"></span></div>
<div class="row-r"><button class="ref go" id="b-add" title="Create a snippet in the standard library">+ New</button><button class="ref" id="b-edit" aria-pressed="false" title="Edit or remove a snippet">Edit</button></div>
<div class="fld" id="f" hidden><input id="f-name" maxlength="120" placeholder="Button name" aria-label="Button name" /><input id="f-stack" maxlength="120" placeholder="Stack (optional): kotlin, android" aria-label="Stack tags" /><textarea id="f-body" rows="3" placeholder="Snippet text — sent to the session on click" aria-label="Snippet text"></textarea><div class="grid"><button class="ref" id="f-save">Save snippet</button><button class="ref" id="f-cancel">Cancel</button></div></div>
<div class="t" id="t"></div>
<div class="res" id="out"></div>`;

const gridEl = document.querySelector('#g') as HTMLElement;
const chipsEl = document.querySelector('#chips') as HTMLElement;
const divEl = document.querySelector('#div1') as HTMLElement;
const div2El = document.querySelector('#div2') as HTMLElement;
const resultEl = document.querySelector('#out') as HTMLElement;
const timeEl = document.querySelector('#t') as HTMLElement;
const refreshBtn = document.querySelector('#b-refresh') as HTMLButtonElement;
const topRowEl = document.querySelector('#toprow') as HTMLElement;
const addBtn = document.querySelector('#b-add') as HTMLButtonElement;
const formEl = document.querySelector('#f') as HTMLElement;
const nameEl = document.querySelector('#f-name') as HTMLInputElement;
const stackEl = document.querySelector('#f-stack') as HTMLInputElement;
const bodyEl = document.querySelector('#f-body') as HTMLTextAreaElement;
const saveBtn = document.querySelector('#f-save') as HTMLButtonElement;
const cancelBtn = document.querySelector('#f-cancel') as HTMLButtonElement;
const editBtn = document.querySelector('#b-edit') as HTMLButtonElement;
const autoBtn = document.querySelector('#autosend') as HTMLButtonElement;
const modeHint = document.querySelector('#modehint') as HTMLElement;

// Bottom toggle: click a main button to auto-send, or fill the input only. Persisted, on by default (keeps the old behavior).
// Note: a status-zone iframe may block localStorage, so every access must be try-wrapped — otherwise the first paint throws and no buttons draw.
const loadAuto = (): boolean => {
  try {
    return localStorage.getItem(AUTO_KEY) !== '0';
  } catch {
    return true;
  }
};
const saveAuto = (v: boolean): void => {
  try {
    localStorage.setItem(AUTO_KEY, v ? '1' : '0');
  } catch { /* ignore persistence failures */ }
};
let autoSend = loadAuto();

// Per-stack filter (variant A): which stack chip is active ('' = All).
// Persisted per project directory, so a Kotlin project keeps `kotlin` while
// another stack's project keeps its own — that is the "own sets per session"
// the feature request asked for, keyed by directory (the host's session scope).
// Same try-wrapped localStorage pattern as autoSend: the status iframe may block it.
const stackKey = (dir: string | null): string => `oc-shortcuts-stack:${dir ?? 'global'}`;
const loadStack = (dir: string | null): string => {
  try {
    return localStorage.getItem(stackKey(dir)) ?? '';
  } catch {
    return '';
  }
};
const saveStack = (dir: string | null, v: string): void => {
  try {
    if (v) localStorage.setItem(stackKey(dir), v);
    else localStorage.removeItem(stackKey(dir));
  } catch { /* ignore persistence failures */ }
};
let activeStack = '';

let lastSig = '';
let lastSkipped = 0;
let editMode = false;
let editingPath: string | null = null;
let curDir: string | null = null;
let hasSession = false;

const now = (): string => new Date().toTimeString().slice(0, 8);

// Result-line acknowledgement: normal color on success, red on failure,
// light-green (`ok`) for mode hints like "Edit mode: ...".
// How it works: single line under the timestamp; `tone` only switches the CSS
// class, the text is always user-safe (host error codes, never internals).
// `bad:boolean` form is kept for older call sites (`true` = 'bad').
const say = (text: string, tone: 'bad' | 'ok' | '' | boolean = ''): void => {
  const kind = tone === true ? 'bad' : tone === false ? '' : tone;
  resultEl.textContent = text;
  resultEl.title = text;
  resultEl.classList.toggle('bad', kind === 'bad');
  resultEl.classList.toggle('ok', kind === 'ok');
  fit();
};

// Fit the host status-zone height: notify the host after content changes
const fit = (): void => {
  const h = Math.ceil(root.getBoundingClientRect().height);
  void host.setHeight(h).catch(() => undefined);
};

// Header Reload: host-rendered button in the section title bar (same line as
// "Shortcuts", flush right). Hosts without `statusControls` keep the in-zone
// top-right button instead — one of the two is always visible, never both.
// Title-bar controls expose only `label` (strict schema, no tooltip field) and
// the host echoes it on hover, so the label stays a bare `↻` glyph.
let headerControls = false;
const publishControls = async (): Promise<void> => {
  try {
    await host.setStatusControls([{ kind: 'button', id: 'refresh', label: '↻' }]);
    headerControls = true;
    topRowEl.hidden = true;
  } catch {
    headerControls = false;
    topRowEl.hidden = false;
    refreshBtn.hidden = false;
  }
};

// Filter chips row: `All` + one chip per discovered stack, hidden entirely when
// nothing is tagged (zero UI noise for untagged libraries). The divider line
// above the row follows the same visibility — no tags, no line either.
const renderChips = (stacks: string[]): void => {
  chipsEl.innerHTML = '';
  const show = stacks.length > 0;
  chipsEl.hidden = !show;
  divEl.hidden = !show;
  div2El.hidden = !show;
  if (!show) return;
  const mk = (value: string, label: string): HTMLButtonElement => {
    const b = document.createElement('button');
    b.className = 'ref';
    b.textContent = label;
    b.title = value ? `Show only “${value}” buttons` : 'Show all buttons';
    b.setAttribute('aria-pressed', String(activeStack === value));
    b.onclick = () => {
      activeStack = value;
      saveStack(curDir, activeStack);
      say(activeStack ? `Filter: ${activeStack}` : 'Filter: all', activeStack ? 'ok' : '');
      void paint(curDir, true);
    };
    return b;
  };
  chipsEl.append(mk('', 'All'), ...stacks.map((s) => mk(s, s)));
};

// Main paint: commands + snippets merged and sorted by display name; one click sends or fills per the bottom toggle.
// Colors are positional (`colorByIndex(i)` on the sorted order) so every visible
// button gets its own hue — no hash collisions. The stack filter applies before
// render (untagged buttons always pass); the timestamp shows the per-source
// breakdown of what is SHOWN (`snippets X + commands Y`) to explain count mismatches.
const paint = async (dir: string | null, force = false): Promise<void> => {
  const data = await loadShortcuts(host, dir);
  const sig = JSON.stringify([data.snippets, data.commands, data.skipped, activeStack]);
  if (!force && sig === lastSig) return;
  lastSig = sig;
  lastSkipped = data.skipped;
  const stacks = allStacks([...data.snippets, ...data.commands]);
  // The active tag may have vanished (file deleted/untagged) — fall back to All
  // instead of rendering an inexplicable empty grid.
  if (activeStack && !stacks.includes(activeStack)) activeStack = '';
  renderChips(stacks);
  const snippets = filterByStack(data.snippets, activeStack);
  const commands = filterByStack(data.commands, activeStack);
  gridEl.innerHTML = '';
  const ordered = sortByLabel([...commands, ...snippets]);
  ordered.forEach((sc, i) => {
    const b = document.createElement('button');
    const c = colorByIndex(i);
    b.style.borderColor = c;
    b.style.background = `color-mix(in srgb, ${c} 16%, transparent)`;
    b.textContent = sc.label;
    b.title = sc.text.length > 200 ? sc.text.slice(0, 200) : sc.text;
    b.onclick = () => void (editMode ? openEditor(sc) : fire(host, sc.text, (t) => say(t), hasSession, autoSend));
    gridEl.appendChild(b);
  });
  if (gridEl.children.length === 0) gridEl.innerHTML = '<span class="mut">No shortcuts</span>';
  timeEl.textContent = `UPD ${now()} · ${snippets.length} snippets + ${commands.length} commands` + (data.skipped ? `, skipped ${data.skipped}` : '');
  fit();
};

// Reload config: force repaint, acknowledge, shared by the title-bar and in-zone buttons
async function refreshNow(): Promise<void> {
  if (refreshBtn.disabled) return;
  refreshBtn.disabled = true;
  say('Reloading…');
  try {
    await paint(curDir, true);
    const n = gridEl.children.length;
    const shown = n === 1 && gridEl.querySelector('.mut') ? 0 : n;
    say(`Reloaded: ${shown} shortcuts` + (lastSkipped ? `, skipped ${lastSkipped}` : ''));
  } catch (e) {
    say(`Reload failed: ${(e as Error).message?.slice(0, 40) ?? 'unknown error'}`, 'bad');
  } finally {
    refreshBtn.disabled = false;
    fit();
  }
}

refreshBtn.onclick = () => void refreshNow();

// New-snippet form: writes a standard library file, then repaints so the button appears.
// In edit mode it reuses the same form bound to an existing file.
const setForm = (open: boolean): void => {
  formEl.hidden = !open;
  addBtn.hidden = open;
  editBtn.hidden = open;
  if (!open) {
    editingPath = null;
  } else {
    nameEl.focus();
  }
  fit();
};

// Edit mode: a click loads the snippet into the form instead of sending it
async function openEditor(sc: { label: string; text: string; file?: string }): Promise<void> {
  if (!sc.file) {
    say('Only snippets can be edited here');
    return;
  }
  say('Loading…');
  const data = await readSnippet(host, sc.file).catch(() => null);
  if (!data) {
    say('Load failed', true);
    return;
  }
  editingPath = sc.file;
  nameEl.value = data.label;
  stackEl.value = data.stacks.join(', ');
  bodyEl.value = data.body;
  setForm(true);
}
editBtn.onclick = () => {
  editMode = !editMode;
  editBtn.setAttribute('aria-pressed', String(editMode));
  editingPath = null;
  setForm(false);
  // Bug #2: mode hint uses the light-green `ok` tone (see `.res.ok`), not the error red.
  say(editMode ? 'Edit mode: click a snippet to edit it' : 'Edit mode off', editMode ? 'ok' : '');
  void paint(curDir, true);
};
addBtn.onclick = () => {
  // Prefill the tag with the active filter so a button created under `kotlin`
  // lands in the `kotlin` set instead of leaking into every other stack.
  stackEl.value = activeStack;
  setForm(true);
};
cancelBtn.onclick = () => setForm(false);
saveBtn.onclick = () => void (async () => {
  saveBtn.disabled = true;
  try {
    const ok = await saveSnippet(host, nameEl.value, bodyEl.value, (t, bad) => say(t, !!bad), editingPath ?? undefined, stackEl.value);
    if (!ok) return;
    const label = nameEl.value.trim();
    nameEl.value = '';
    stackEl.value = '';
    bodyEl.value = '';
    setForm(false);
    await paint(curDir, true);
    say(`Saved: ${label}`);
  } finally {
    saveBtn.disabled = false;
    fit();
  }
})();

// Bottom pill toggle: switch auto-send vs fill-only, persisted + acknowledged
const syncAutoHint = (): void => {
  autoBtn.classList.toggle('on', autoSend);
  autoBtn.setAttribute('aria-checked', String(autoSend));
  modeHint.textContent = autoSend ? 'On: click sends' : 'Off: fill only';
};
autoBtn.onclick = () => {
  autoSend = !autoSend;
  saveAuto(autoSend);
  syncAutoHint();
  say(autoSend ? 'Auto-send on' : 'Auto-send off, fill only');
};
syncAutoHint();

new ResizeObserver(() => fit()).observe(root);

// First paint / project switch must also acknowledge paint failures — avoid a blank that looks like zero buttons
const safePaint = (dir: string | null, force = false): void => {
  void paint(dir, force).catch((e) => say(`Load failed: ${(e as Error).message?.slice(0, 60) ?? e}`, true));
};

setInterval(() => { if (!document.hidden) void paint(curDir); }, REFRESH_INTERVAL_MS);

host.onReady((ctx) => {
  applyHostReady(ctx, document.documentElement);
  curDir = ctx.directory ?? null;
  hasSession = !!ctx.session;
  activeStack = loadStack(curDir);
  // New hosts render Reload in the section title bar (same line as the title);
  // older hosts without `statusControls` keep the in-zone top-right button.
  if (ctx.features?.statusControls === true) void publishControls();
  else {
    topRowEl.hidden = false;
    refreshBtn.hidden = false;
  }
  safePaint(curDir);
});

host.onDirectory((next) => {
  curDir = next;
  activeStack = loadStack(curDir);
  // After a project switch the host clears title-bar controls — re-publish.
  if (headerControls) void publishControls();
  safePaint(curDir);
});

// Bug #1 fix: `hasSession` from `onReady` goes stale the moment the user opens
// a new chat (the zone does not reload, so the old `false` blocked every click
// with "Open or create a session first" and the text never reached the input).
// These two live subscriptions keep the hint fresh; `fire()` itself stays
// optimistic (it always tries `host.prompt()` and lets NO_SESSION decide),
// so even a race between click and event delivery still fills/sends.
host.onSession((s) => {
  hasSession = !!s;
});
host.onSessionLifecycle((e) => {
  if (e.phase === 'started') hasSession = true;
});

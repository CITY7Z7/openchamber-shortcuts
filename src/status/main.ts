// Work Status shortcut zone: commands + snippets, click to send, bottom pill toggles auto-send.
// The title bar holds the reload button; older hosts without title controls fall back to the in-zone button.
import { connectHost } from '@openchamber/sdk';
import { applyHostReady } from '@openchamber/sdk/ui';
import { loadShortcuts, readSnippet, saveSnippet, buildSnippetFile, fire, colorFor, sortByLabel } from '../shared/shortcuts.ts';

const host = connectHost();

// —— Constants ——
const AUTO_KEY = 'oc-shortcuts-autosend'; // bottom toggle persistence, on by default
const REFRESH_INTERVAL_MS = 30_000; // status zone re-reads snippets/commands every 30 s

// Title-bar control callbacks must register synchronously; handlers are declared below
host.onStatusControl((e) => {
  if (e.id === 'refresh') void refreshNow();
});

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
.fld{display:flex;flex-direction:column;gap:6px}
.fld[hidden]{display:none}
.fld input,.fld textarea{font:inherit;font-size:12px;padding:4px 8px;border:1px solid var(--oc-border,#8888);border-radius:8px;background:var(--oc-elevated,inherit);color:inherit;resize:vertical}
.mut{font-size:12px;opacity:.7}
.t{white-space:normal;word-break:break-all;font-size:11px;opacity:.75;font-variant-numeric:tabular-nums}
.res{white-space:normal;word-break:break-all;font-size:11px;opacity:.75}
.res.bad{color:#f87171;opacity:1}
</style>
<div class="grid" id="g"></div>
<div class="bar"><span class="cap" title="On: a button click sends to the session at once; off: fills the input only">Auto-send<button class="pill on" id="autosend" role="switch" aria-checked="true" aria-label="Auto-send"><span class="knob"></span></button></span><span class="mut" id="modehint"></span></div>
<div class="grid"><button class="ref" id="b-refresh" title="Pull the latest snippets and commands from disk" hidden>↻ Reload</button><button class="ref" id="b-add" title="Create a snippet in the standard library">+ New</button><button class="ref" id="b-edit" aria-pressed="false" title="Edit or remove a snippet">Edit</button></div>
<div class="fld" id="f" hidden><input id="f-name" maxlength="120" placeholder="Button name" aria-label="Button name" /><textarea id="f-body" rows="3" placeholder="Snippet text — sent to the session on click" aria-label="Snippet text"></textarea><div class="grid"><button class="ref" id="f-save">Save snippet</button><button class="ref" id="f-del" hidden>Delete</button><button class="ref" id="f-cancel">Cancel</button></div></div>
<div class="t" id="t"></div>
<div class="res" id="out"></div>`;

const gridEl = document.querySelector('#g') as HTMLElement;
const resultEl = document.querySelector('#out') as HTMLElement;
const timeEl = document.querySelector('#t') as HTMLElement;
const refreshBtn = document.querySelector('#b-refresh') as HTMLButtonElement;
const addBtn = document.querySelector('#b-add') as HTMLButtonElement;
const formEl = document.querySelector('#f') as HTMLElement;
const nameEl = document.querySelector('#f-name') as HTMLInputElement;
const bodyEl = document.querySelector('#f-body') as HTMLTextAreaElement;
const saveBtn = document.querySelector('#f-save') as HTMLButtonElement;
const delBtn = document.querySelector('#f-del') as HTMLButtonElement;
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

let lastSig = '';
let lastSkipped = 0;
let editMode = false;
let editingPath: string | null = null;
let curDir: string | null = null;
let hasSession = false;
let headerControls = false;

const now = (): string => new Date().toTimeString().slice(0, 8);

// Result-line acknowledgement: normal color on success, red on failure
const say = (text: string, bad = false): void => {
  resultEl.textContent = text;
  resultEl.title = text;
  resultEl.classList.toggle('bad', bad);
  fit();
};

// Fit the host status-zone height: notify the host after content changes
const fit = (): void => {
  const h = Math.ceil(root.getBoundingClientRect().height);
  void host.setHeight(h).catch(() => undefined);
};

// Title-bar reload button; hosts without support fall back to the in-zone button
const publishControls = async (): Promise<void> => {
  try {
    // Title-bar controls expose only `label` (schema is strict, no tooltip field),
    // and the host echoes it on hover — so the label stays a bare glyph.
    // The real explanation lives in the in-zone button's `title`.
    await host.setStatusControls([{ kind: 'button', id: 'refresh', label: '↻' }]);
    headerControls = true;
    refreshBtn.hidden = true;
  } catch {
    headerControls = false;
    refreshBtn.hidden = false;
  }
};

// Main paint: commands + snippets merged and sorted by display name; one click sends or fills per the bottom toggle
const paint = async (dir: string | null, force = false): Promise<void> => {
  const data = await loadShortcuts(host, dir);
  const sig = JSON.stringify([data.snippets, data.commands, data.skipped]);
  if (!force && sig === lastSig) return;
  lastSig = sig;
  lastSkipped = data.skipped;
  const { snippets, commands } = data;
  gridEl.innerHTML = '';
  for (const sc of sortByLabel([...commands, ...snippets])) {
    const b = document.createElement('button');
    const c = colorFor(sc.label);
    b.style.borderColor = c;
    b.style.background = `color-mix(in srgb, ${c} 16%, transparent)`;
    b.textContent = sc.label;
    b.title = sc.text.length > 200 ? sc.text.slice(0, 200) : sc.text;
    b.onclick = () => void (editMode ? openEditor(sc) : fire(host, sc.text, (t) => say(t), hasSession, autoSend));
    gridEl.appendChild(b);
  }
  if (gridEl.children.length === 0) gridEl.innerHTML = '<span class="mut">No shortcuts</span>';
  timeEl.textContent = `Updated ${now()}` + (data.skipped ? `, skipped ${data.skipped}` : '');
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
    say(`Reloaded: ${n === 1 && gridEl.querySelector('.mut') ? 0 : n} shortcuts` + (lastSkipped ? `, skipped ${lastSkipped}` : ''));
  } catch (e) {
    say(`Reload failed: ${(e as Error).message?.slice(0, 40) ?? 'unknown error'}`, true);
  } finally {
    refreshBtn.disabled = false;
    fit();
  }
}

refreshBtn.onclick = () => void refreshNow();

// New-snippet form: writes a standard library file, then repaints so the button appears.
// In edit mode it reuses the same form bound to an existing file, plus Delete.
const setForm = (open: boolean): void => {
  formEl.hidden = !open;
  addBtn.hidden = open;
  editBtn.hidden = open;
  if (!open) {
    editingPath = null;
    delBtn.hidden = true;
  } else {
    delBtn.hidden = editingPath === null;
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
  bodyEl.value = data.body;
  setForm(true);
}
editBtn.onclick = () => {
  editMode = !editMode;
  editBtn.setAttribute('aria-pressed', String(editMode));
  editingPath = null;
  setForm(false);
  say(editMode ? 'Edit mode: click a snippet to edit it' : 'Edit mode off');
  void paint(curDir, true);
};
addBtn.onclick = () => setForm(true);
cancelBtn.onclick = () => setForm(false);
saveBtn.onclick = () => void (async () => {
  saveBtn.disabled = true;
  try {
    const ok = await saveSnippet(host, nameEl.value, bodyEl.value, (t, bad) => say(t, !!bad), editingPath ?? undefined);
    if (!ok) return;
    const label = nameEl.value.trim();
    nameEl.value = '';
    bodyEl.value = '';
    setForm(false);
    await paint(curDir, true);
    say(`Saved: ${label}`);
  } finally {
    saveBtn.disabled = false;
    fit();
  }
})();
delBtn.onclick = () => void (async () => {
  if (!editingPath) return;
  delBtn.disabled = true;
  try {
    // No file-delete API on the host: empty the body so the button disappears.
    // The .md stays on disk — delete it by hand for a full cleanup.
    await host.writeFile(editingPath, buildSnippetFile(nameEl.value, ''));
    const label = nameEl.value.trim();
    nameEl.value = '';
    bodyEl.value = '';
    setForm(false);
    await paint(curDir, true);
    say(`Removed: ${label} (empty file left in the library)`);
  } catch (e) {
    say('Request failed', true);
    console.debug(e);
  } finally {
    delBtn.disabled = false;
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
  // New hosts put the reload button in the section title bar; older hosts keep the in-zone button
  if (ctx.features?.statusControls === true) void publishControls();
  else refreshBtn.hidden = false;
  safePaint(curDir);
});

// After switching projects the host clears title-bar controls, so re-publish them
host.onDirectory((next) => {
  curDir = next;
  if (headerControls) void publishControls();
  safePaint(curDir);
});

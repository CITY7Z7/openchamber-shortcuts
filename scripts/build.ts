// Single-file IIFE: OpenChamber installs extensions without building, so status/main.js must be committed.
// index.html is also a build artifact: a version query string keeps browsers from caching a stale main.js.
import { writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

// Build target: entry ts → output js + cache-busting html
const TARGETS = [
  { entry: 'src/status/main.ts', out: 'status/main.js', html: 'status/index.html' },
] as const;

const pkg = JSON.parse(await Bun.file(resolve('package.json')).text()) as { version?: string };
const stamp = `${pkg.version ?? '0.0.0'}-${Date.now().toString(36)}`;
for (const target of TARGETS) {
  const result = await Bun.build({
    entrypoints: [resolve(target.entry)],
    format: 'iife',
    target: 'browser',
    minify: true,
  });
  const artifact = result.outputs[0];
  if (!result.success || !artifact) {
    console.error(result.logs.map((log) => log.message).join('\n') || `Build failed: ${target.entry}`);
    process.exit(1);
  }
  await writeFile(resolve(target.out), await artifact.text());
  console.log(`${target.out}  ${(artifact.size / 1024).toFixed(1)} KB`);
  await writeFile(
    resolve(target.html),
    // CSP via meta (headers are set by the host, none exist here): scripts 'self' only,
    // style 'unsafe-inline' is required — main.ts injects a <style> block and per-button inline styles.
    // frame-ancestors is ignored in meta — embedding is controlled by the host.
    '<!doctype html>\n<html>\n  <head>\n    <meta charset="utf-8" />\n    <meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'self\'; style-src \'unsafe-inline\'; img-src \'none\'; connect-src \'none\'; base-uri \'none\'; form-action \'none\'" />\n    <meta name="viewport" content="width=device-width, initial-scale=1" />\n    <title>Shortcuts</title>\n  </head>\n  <body>\n    <div id="root"></div>\n    <script src="main.js?v=' + stamp + '"></script>\n  </body>\n</html>\n',
  );
}

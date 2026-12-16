// Copies the web game (../reef-drop) into www/, which Capacitor bundles into the app.
import { cpSync, rmSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
const src = root + '../reef-drop/', out = root + 'www/';
rmSync(out, { recursive: true, force: true });
mkdirSync(out);
for (const f of ['index.html', 'themes', 'fonts']) cpSync(src + f, out + f, { recursive: true });
console.log('Copied game into www/');

// Copies the hub page (../index.html + ../hub) and every game folder into www/, which Capacitor bundles into the app.
// When a new game is added to the hub, add its folder here too.
import { cpSync, rmSync, mkdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
const repo = root + '../', out = root + 'www/';
const GAMES = ['reef-drop', 'gem-quest', 'tower-tussle', 'tic-tac-toe'];
const SKIP = new Set(['CLAUDE.md', 'tests']);   // notes and tests stay out of the app
rmSync(out, { recursive: true, force: true });
mkdirSync(out);
cpSync(repo + 'index.html', out + 'index.html');
cpSync(repo + 'hub', out + 'hub', { recursive: true });
for (const g of GAMES) {
  if (!existsSync(repo + g + '/index.html')) throw new Error('missing game ' + g);
  cpSync(repo + g, out + g, { recursive: true, filter: src => !SKIP.has(src.split('/').pop()) });
}
console.log('Copied hub and ' + GAMES.length + ' games into www/');

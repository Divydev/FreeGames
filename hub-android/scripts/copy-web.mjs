// Copies the hub page (../index.html + ../hub) and every game folder into www/, which Capacitor bundles into the app.
// When a new game is added to the hub, add its folder here too.
import { cpSync, rmSync, mkdirSync, existsSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
const repo = root + '../', out = root + 'www/';
const GAMES = ['reef-drop', 'gem-quest', 'tower-tussle', 'tic-tac-toe'];
const SKIP = new Set(['CLAUDE.md', 'tests']);   // notes and tests stay out of the app
rmSync(out, { recursive: true, force: true });
mkdirSync(out);
cpSync(repo + 'index.html', out + 'index.html');
cpSync(repo + 'hub', out + 'hub', { recursive: true });
// Brainstorm prototypes (built on ../core): copied when their folder has an index.html
const PROTOS = ['ludo', 'snakes-ladders', 'chess', 'checkers', 'backgammon', 'chinese-checkers', 'mancala', 'mill',
  'pick-up-sticks', 'roll-em', 'insanity', 'connectors', 'minesweeper', 'nonograms', 'snake', 'runner'];
const protos = PROTOS.filter(g => existsSync(repo + g + '/index.html'));
if (protos.length) cpSync(repo + 'core', out + 'core', { recursive: true, filter: src => !SKIP.has(src.split('/').pop()) && !src.includes('/demo') });
for (const g of protos) cpSync(repo + g, out + g, { recursive: true, filter: src => !SKIP.has(src.split('/').pop()) });
if (protos.length) console.log('Prototypes: ' + protos.join(', '));
for (const g of GAMES) {
  if (!existsSync(repo + g + '/index.html')) throw new Error('missing game ' + g);
  cpSync(repo + g, out + g, { recursive: true, filter: src => !SKIP.has(src.split('/').pop()) });
}
// Build flavor for the hub page: 'dev' (Divy's phone, shows Develop/Maybe/Drop picks) or 'play' (testers).
const build = process.env.FG_BUILD === 'play' ? 'play' : 'dev';
writeFileSync(out + 'hub/build.js', `window.FG_BUILD='${build}';\n`);
console.log('Build: ' + build);
console.log('Copied hub and ' + GAMES.length + ' games into www/');

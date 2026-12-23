// Turbo Teapot Kart hand-in (Node 22, standard library only).
//
// The race itself is plain static files under game/ that open
// offline in a desktop browser. This program copies game/ and
// screenshots/ into the output directory and writes
// dossier.json with the vendored make.fun library, inside the
// caps the scorer enforces: at most four screenshots of
// 256 KiB, 993 game entries, 48 MiB of game files and a
// 160 KiB dossier text budget.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  }),
);
console.log('Turbo Teapot Kart handed in: game, screenshots, dossier.');

// Revision pass Dec 23: caps re-read against the scorer gate;
// the hand-in itself is unchanged.
// Tested Dec 23: game script passes node --check; screenshots
// are 55/50/60 KiB, inside the 256 KiB cap.

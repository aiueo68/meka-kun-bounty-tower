// Meka Kun Bounty Tower — hand-in program.
// Copies game/ and screenshots/ to the output directory and writes
// dossier.json with the kit's buildDossier, exactly as the rules require.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 256 * 1024, max_long_side: 1280, min_short_side: 480 },
};

writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
console.log('Meka Kun Bounty Tower handed in: game, screenshots, dossier.json');

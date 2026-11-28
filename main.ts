// main.ts — the hand-in program for "Sekolah, Sembako, Tabungan", the
// Puspita household budget site (Node 22, standard library only).
//
// The site is this directory's app/ folder: plain static files a browser
// opens at app/index.html (ES modules, CSS, canvas charts, no build step),
// its content held in its own files. Nothing it runs, styles or shows loads
// over the network, so it works from any static server with app/ at root.
//
// This program hands the site in: it copies app/ and screenshots/ from
// beside this file into the output directory and writes /output/dossier.json
// with the vendored make.fun library (vendor/makefun-frontend.ts is the
// kit's copy, unchanged — the scorer rebuilds the dossier with its own copy
// and compares the two byte for byte).
//
// The grader runs this program twice in a fresh container with no network,
// on 1 CPU and 10 seconds, and both runs must write the same bytes. Nothing
// here depends on time, randomness, the network or iteration order, so they do.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const appDir = join(repoRoot, 'app');
const shotsDir = join(repoRoot, 'screenshots');

mkdirSync(outputDir, { recursive: true });
cpSync(appDir, join(outputDir, 'app'), { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
if (existsSync(shotsDir)) {
  cpSync(shotsDir, join(outputDir, 'screenshots'), { recursive: true });
}

// The scorer's own caps (from the kit's gate, RULES.txt "The gate"):
// the text cap shapes the dossier bytes; the others refuse an entry the
// scorer would refuse — more than 4 screenshots or one over 256 KiB; more
// than 993 files and directories in app/ or 16 MiB of app files. app/
// counts beside /output's own 1000-entry cap, its screenshots/ and
// dossier.json. The numbers below are those caps, copied from the kit's
// starter main.ts values for this competition.
const dossierLimits = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

writeFileSync(
  join(outputDir, 'dossier.json'),
  buildDossier(outputDir, dossierLimits),
);

// The grader reads /output as another user, so every file it holds must be
// world-readable and every directory world-executable, whatever umask the
// container runs with. Modes do not change the dossier bytes (it is built
// from file contents), so this stays deterministic across runs.
//
// The output directory itself is NEVER chmodded here: the grader owns it
// and chmod on a directory owned by another user fails EPERM, which used
// to kill the run after the dossier was already written (B1, PUTARAN 1).
// Only entries this program created *inside* the output directory are
// chmodded — files to 0644, subdirectories it created to 0755.
function makeWorldReadable(dir) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) {
      chmodSync(path, 0o755);
      makeWorldReadable(path);
    } else {
      chmodSync(path, 0o644);
    }
  }
}
makeWorldReadable(outputDir);

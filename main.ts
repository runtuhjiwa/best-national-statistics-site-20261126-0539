// NusaStat — program penyerahan entry (Node 22, standard library only).
// Situsnya berupa file statis di app/ (HTML, CSS, modul ES, tanpa build step)
// dan tangkapan layarnya di screenshots/. Program ini menyalin keduanya ke
// direktori keluaran lalu menulis dossier.json memakai pustaka make.fun yang
// divendor di vendor/makefun-frontend.ts — pustaka itu jangan diubah, karena
// pemeriksa membandingkan dossier.json dengan hasil pustaka yang sama.
//
// Di luar wadah penilai, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
cpSync(join(here, 'app'), join(outDir, 'app'), { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
}

// Batas-batas dari RULES.txt: dossier paling banyak 160 KiB teks, paling
// banyak 4 screenshot @ 256 KiB, app/ paling banyak 993 entri dan 16 MiB.
writeFileSync(
  join(outDir, 'dossier.json'),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

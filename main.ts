// NusaData — program penyerah entry make.fun (Node 22, standard library only).
//
// Situsnya adalah file statis di app/ (index.html + CSS + modul ES, tanpa build step),
// dan screenshot-nya di screenshots/. Tugas program ini hanya menyerahkan keduanya:
// menyalin app/ dan screenshots/ dari samping file ini ke direktori output, lalu
// menulis /output/dossier.json dengan buildDossier dari vendor/makefun-frontend.ts.
// vendor/makefun-frontend.ts dibiarkan apa adanya: scorer membandingkan dossier.json
// dengan hasil yang ditulis salinannya sendiri, byte demi byte.
//
// Uji lokal:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Jalankan situs: node serve.ts  lalu buka http://localhost:8080
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gagal cepat bila berkas wajib tidak ada, daripada menyerahkan entry yang rusak.
for (const required of ["app/index.html", "app/main.js", "vendor/makefun-frontend.ts"]) {
  if (!existsSync(join(here, required))) throw new Error(`berkas wajib tidak ditemukan: ${required}`);
}

mkdirSync(outDir, { recursive: true });
cpSync(join(here, "app"), join(outDir, "app"), { recursive: true });
mkdirSync(join(outDir, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(outDir, "screenshots"), { recursive: true });
}

// Batas mengikuti gate scorer: paling banyak 4 screenshot @ 256 KiB,
// app/ paling banyak 993 file dan 16 MiB, teks dossier paling banyak 160 KiB.
const dossierText = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, "dossier.json"), dossierText);
console.log(`NusaData diserahkan ke ${outDir} (dossier ${dossierText.length} byte)`);

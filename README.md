# NusaData — Statistik Indonesia

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/wisnugeraha/national-stats-site/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/wisnugeraha/national-stats-site/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

**NusaData** adalah situs statistik nasional Indonesia yang statis dan berjalan luring: penduduk, ekonomi, ketenagakerjaan, harga & inflasi, dan perbandingan provinsi — semuanya dengan angka nyata dari Badan Pusat Statistik (BPS) beserta sumber dan tahunnya.

## Isi situs

- **Beranda** — 6 kartu indikator utama 2024 (penduduk 281,6 juta; PDB Rp22.139 triliun; PDB per kapita Rp78,6 juta; inflasi 1,57%; pengangguran 4,91%; kemiskinan 8,57%), grafik pertumbuhan PDB 2019–2024, grafik inflasi, dan sorotan provinsi.
- **Penduduk** — tren penduduk 2019–2024 (pemilih rentang tahun), struktur umur, dan tabel penduduk–kemiskinan–IPM.
- **Ekonomi** — pertumbuhan PDB (tab rentang tahun), PDB nominal, dan 5 lapangan usaha terbesar.
- **Ketenagakerjaan** — tren pengangguran 2019–2024 dan TPT menurut pendidikan (SMK tertinggi: 9,01%).
- **Harga & Inflasi** — inflasi bulanan 2024, inflasi akhir tahun 2019–2024, dan penjelasan IHK.
- **Provinsi** — tabel 15 provinsi dengan filter pulau dan pencarian, plus PDRB terbesar.
- **Tentang & Metodologi** — sumber data, glosarium istilah, dan catatan teknis.

Semua grafik digambar sendiri sebagai SVG (tanpa library eksternal), semua kontrol berfungsi, dan situs tidak melakukan satu pun permintaan jaringan.

## Menjalankan lokal

```sh
node serve.ts
# buka http://localhost:8080
```

## Menyerahkan (program entry)

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` menyalin `app/` dan `screenshots/` ke direktori output dan menulis `dossier.json` dengan `buildDossier` dari `vendor/makefun-frontend.ts`.

## Struktur

```
app/
  index.html   kerangka + navigasi + kotak cari
  style.css    palet hijau zamrud + krem, responsif
  main.js      router hash + pencarian indikator
  views.js     tujuh halaman situs
  charts.js    grafik SVG (batang, garis, batang horizontal)
  data.js      angka-angka BPS 2019–2024
main.ts        program penyerah (Node 22, stdlib saja)
serve.ts       server statis lokal
screenshots/  render asli situs di Chromium
vendor/       makefun-frontend.ts (dari kit, tidak diubah)
```

## Sumber data

Badan Pusat Statistik (BPS): Berita Resmi Statistik, Statistik Indonesia, Susenas, Sakernas, Sensus Penduduk 2020. NusaData disusun independen dan bukan situs resmi BPS.

## Lisensi

MIT — lihat `LICENSE`.

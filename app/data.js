// data.js — angka-angka pokok Indonesia, disusun dari publikasi Badan Pusat Statistik (BPS).
// Setiap seri mencantumkan sumber dan tahun di tampilan; jangan menambah angka tanpa sumber.
export const SOURCE_BPS = "BPS";

// Kepadatan penduduk 2024: sekitar 147 jiwa per km persegi (BPS, proyeksi 2024).
// Di Pulau Jawa kepadatannya di atas 1.100 jiwa per km persegi.
export const POPULATION_DENSITY_2024 = 147;
export const DATA_LAST_UPDATED = "November 2026 (rilis BPS tahun 2024)";

export const YEARS = [2019, 2020, 2021, 2022, 2023, 2024];

export const SERIES = {
  population: {
    label: "Jumlah penduduk",
    unit: "juta jiwa",
    values: [269.6, 270.2, 272.7, 275.8, 278.7, 281.6],
    source: "BPS, Proyeksi Penduduk & Sensus Penduduk 2020",
    note: "Sensus Penduduk 2020 mencatat 270,2 juta jiwa; proyeksi pertengahan tahun 2024 mencapai 281,6 juta jiwa. Kepadatan rata-rata 147 jiwa per km persegi.",
  },
  gdpNominal: {
    label: "PDB atas dasar harga berlaku",
    unit: "Rp triliun",
    values: [15834, 15434, 16977, 19588, 20892, 22139],
    source: "BPS, PDB 2024",
    note: "Nilai seluruh barang dan jasa akhir yang dihasilkan Indonesia dalam setahun.",
  },
  gdpGrowth: {
    label: "Pertumbuhan ekonomi (PDB riil)",
    unit: "% y-on-y",
    values: [5.02, -2.07, 3.7, 5.31, 5.05, 5.03],
    source: "BPS, PDB 2024",
    note: "Tahun 2020 terkontraksi -2,07% karena pandemi Covid-19, lalu pulih di atas 5% sejak 2022.",
  },
  gdpPerCapita: {
    label: "PDB per kapita",
    unit: "Rp juta",
    values: [59.3, 57.3, 62.2, 71.0, 75.0, 78.6],
    source: "BPS, PDB 2024",
    note: "Setara sekitar US$4.960 pada 2024.",
  },
  inflation: {
    label: "Inflasi (IHK, Desember y-on-y)",
    unit: "%",
    values: [2.72, 1.68, 1.87, 5.51, 2.61, 1.57],
    source: "BPS, Indeks Harga Konsumen",
    note: "Inflasi Desember 2024 sebesar 1,57% — terendah dalam enam tahun terakhir.",
  },
  unemployment: {
    label: "Tingkat Pengangguran Terbuka (Agustus)",
    unit: "%",
    values: [5.28, 7.07, 6.49, 5.86, 5.32, 4.91],
    source: "BPS, Sakernas Agustus",
    note: "Agustus 2024: 7,47 juta pengangguran dari angkatan kerja 152,11 juta orang.",
  },
  poverty: {
    label: "Persentase penduduk miskin (September)",
    unit: "%",
    values: [9.22, 10.19, 9.71, 9.57, 9.36, 8.57],
    source: "BPS, Susenas September",
    note: "September 2024: 24,06 juta penduduk miskin, turun dari 25,22 juta pada Maret 2024.",
  },
  hdi: {
    label: "Indeks Pembangunan Manusia (IPM)",
    unit: "poin",
    values: [71.92, 71.94, 72.29, 73.37, 74.39, 75.02],
    source: "BPS, IPM 2024",
    note: "IPM 2024 sebesar 75,02 — kategori tinggi — naik 0,63 poin dari 2023.",
  },
};

// Inflasi bulanan (y-on-y) sepanjang 2024 — BPS, IHK.
export const MONTHLY_INFLATION_2024 = [
  { month: "Jan", value: 2.57 },
  { month: "Feb", value: 2.75 },
  { month: "Mar", value: 3.05 },
  { month: "Apr", value: 3.0 },
  { month: "Mei", value: 2.84 },
  { month: "Jun", value: 2.51 },
  { month: "Jul", value: 2.13 },
  { month: "Agu", value: 2.12 },
  { month: "Sep", value: 1.84 },
  { month: "Okt", value: 1.71 },
  { month: "Nov", value: 1.55 },
  { month: "Des", value: 1.57 },
];

// Struktur umur penduduk 2024 (BPS, proyeksi) — persen dari total penduduk.
export const AGE_STRUCTURE_2024 = [
  { group: "0–14 tahun", share: 24.0 },
  { group: "15–64 tahun (produktif)", share: 68.9 },
  { group: "65 tahun ke atas", share: 7.1 },
];

// Lima lapangan usaha terbesar menurut pangsa PDB 2024 — BPS.
export const TOP_SECTORS_2024 = [
  { sector: "Industri pengolahan", share: 18.67 },
  { sector: "Perdagangan besar & eceran", share: 13.02 },
  { sector: "Pertanian, kehutanan & perikanan", share: 11.92 },
  { sector: "Konstruksi", share: 9.94 },
  { sector: "Pertambangan & penggalian", share: 8.44 },
];

// TPT menurut pendidikan tertinggi yang ditamatkan, Agustus 2024 — BPS, Sakernas.
export const UNEMPLOYMENT_BY_EDUCATION_2024 = [
  { level: "SMK", tpt: 9.01 },
  { level: "SMA", tpt: 7.05 },
  { level: "SMP", tpt: 5.73 },
  { level: "Universitas", tpt: 5.45 },
  { level: "Diploma I/II/III", tpt: 4.45 },
  { level: "SD ke bawah", tpt: 2.57 },
];

// Provinsi pilihan: penduduk 2024 (juta jiwa), PDRB 2024 (Rp triliun),
// kemiskinan Sep 2024 (%), TPT Agu 2024 (%). Sumber: BPS, 2024.
export const PROVINCES = [
  { name: "Jawa Barat", island: "Jawa", population: 50.35, gdp: 2823, poverty: 7.51, unemployment: 6.75 },
  { name: "Jawa Timur", island: "Jawa", population: 41.92, gdp: 3168, poverty: 9.56, unemployment: 4.19 },
  { name: "Jawa Tengah", island: "Jawa", population: 37.89, gdp: 1818, poverty: 9.58, unemployment: 4.78 },
  { name: "Sumatera Utara", island: "Sumatera", population: 15.59, gdp: 1109, poverty: 7.57, unemployment: 5.6 },
  { name: "Banten", island: "Jawa", population: 12.43, gdp: 872, poverty: 5.84, unemployment: 6.68 },
  { name: "DKI Jakarta", island: "Jawa", population: 10.56, gdp: 3679, poverty: 4.14, unemployment: 6.21 },
  { name: "Sulawesi Selatan", island: "Sulawesi", population: 9.28, gdp: 658, poverty: 7.77, unemployment: 4.39 },
  { name: "Lampung", island: "Sumatera", population: 9.08, gdp: 462, poverty: 10.47, unemployment: 4.19 },
  { name: "Sumatera Selatan", island: "Sumatera", population: 8.84, gdp: 598, poverty: 11.07, unemployment: 3.86 },
  { name: "Riau", island: "Sumatera", population: 6.71, gdp: 1066, poverty: 6.42, unemployment: 3.7 },
  { name: "Kalimantan Timur", island: "Kalimantan", population: 4.01, gdp: 836, poverty: 5.51, unemployment: 5.14 },
  { name: "Bali", island: "Bali & Nusa Tenggara", population: 4.34, gdp: 294, poverty: 3.8, unemployment: 1.79 },
  { name: "Aceh", island: "Sumatera", population: 5.52, gdp: 243, poverty: 12.64, unemployment: 5.75 },
  { name: "Nusa Tenggara Timur", island: "Bali & Nusa Tenggara", population: 5.62, gdp: 130, poverty: 19.02, unemployment: 3.4 },
  { name: "Papua Pegunungan", island: "Papua", population: 1.44, gdp: 52, poverty: 29.66, unemployment: 1.32 },
];

// Indikator yang bisa dicari dari kotak pencari di header.
export const INDICATORS = [
  { name: "Jumlah penduduk Indonesia", value: "281,6 juta jiwa", year: 2024, route: "#/population" },
  { name: "PDB Indonesia", value: "Rp22.139 triliun", year: 2024, route: "#/economy" },
  { name: "Pertumbuhan ekonomi", value: "5,03%", year: 2024, route: "#/economy" },
  { name: "PDB per kapita", value: "Rp78,6 juta", year: 2024, route: "#/economy" },
  { name: "Inflasi Desember", value: "1,57% (y-on-y)", year: 2024, route: "#/prices" },
  { name: "Tingkat pengangguran terbuka", value: "4,91%", year: 2024, route: "#/employment" },
  { name: "Persentase penduduk miskin", value: "8,57%", year: 2024, route: "#/population" },
  { name: "Indeks Pembangunan Manusia", value: "75,02", year: 2024, route: "#/population" },
  { name: "Angkatan kerja", value: "152,11 juta orang", year: 2024, route: "#/employment" },
  { name: "Penduduk Jawa Barat", value: "50,35 juta jiwa", year: 2024, route: "#/regions" },
  { name: "PDRB DKI Jakarta", value: "Rp3.679 triliun", year: 2024, route: "#/regions" },
  { name: "Kemiskinan Papua Pegunungan", value: "29,66%", year: 2024, route: "#/regions" },
];

export function latest(seriesKey) {
  const s = SERIES[seriesKey];
  return s.values[s.values.length - 1];
}

export function formatId(n, decimals = 2) {
  return n.toLocaleString("id-ID", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

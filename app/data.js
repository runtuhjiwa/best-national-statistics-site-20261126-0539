// NusaStat — data statistik Indonesia.
// Semua angka di bawah ini angka resmi yang diterbitkan Badan Pusat Statistik
// (BPS), Bank Dunia, Perserikatan Bangsa-Bangsa (UN WPP 2024) dan APJII.
// Setiap deret mencantumkan sumber dan tahun rujukannya di dekat angka yang
// ditampilkan; halaman Sumber Data memuat daftar lengkapnya.

export const META = {
  country: 'Indonesia',
  year: 2024,
  updated: '26 November 2026',
  currency: 'Rupiah (Rp)',
};

export const KPI = [
  { id: 'pop', label: 'Jumlah Penduduk', value: '281,6 jt', sub: 'pertengahan 2024', source: 'BPS' },
  { id: 'gdp', label: 'PDB Harga Berlaku', value: 'Rp22.139 T', sub: 'tahun 2024', source: 'BPS' },
  { id: 'growth', label: 'Pertumbuhan Ekonomi', value: '5,03%', sub: 'tahun 2024 (c-to-c)', source: 'BPS' },
  { id: 'inflation', label: 'Inflasi Tahunan', value: '1,57%', sub: 'Des 2024 (y-on-y)', source: 'BPS' },
  { id: 'poverty', label: 'Tingkat Kemiskinan', value: '8,57%', sub: 'September 2024', source: 'BPS' },
  { id: 'unemp', label: 'Pengangguran Terbuka', value: '4,91%', sub: 'Agustus 2024', source: 'BPS' },
  { id: 'hdi', label: 'Indeks Pembangunan Manusia', value: '75,02', sub: 'kategori tinggi, 2024', source: 'BPS' },
  { id: 'life', label: 'Umur Harapan Hidup', value: '74,15 thn', sub: 'saat lahir, 2024', source: 'BPS' },
];

// Deret tahunan 2019-2024 (atau 2020-2024 bila datanya baru tersedia).
export const SERIES = {
  gdpGrowth: {
    title: 'Pertumbuhan ekonomi (PDB, % per tahun)',
    unit: '%',
    source: 'BPS, Berita Resmi Statistik 5 Februari 2025',
    points: [
      { year: 2019, value: 5.02 }, { year: 2020, value: -2.07 },
      { year: 2021, value: 3.7 }, { year: 2022, value: 5.31 },
      { year: 2023, value: 5.05 }, { year: 2024, value: 5.03 },
    ],
  },
  inflation: {
    title: 'Inflasi tahunan (IHK, % y-on-y)',
    unit: '%',
    source: 'BPS, Berita Resmi Statistik 2 Januari 2025',
    points: [
      { year: 2019, value: 2.72 }, { year: 2020, value: 1.68 },
      { year: 2021, value: 1.87 }, { year: 2022, value: 5.51 },
      { year: 2023, value: 2.61 }, { year: 2024, value: 1.57 },
    ],
  },
  poverty: {
    title: 'Tingkat kemiskinan (% penduduk, September)',
    unit: '%',
    source: 'BPS, Berita Resmi Statistik 2024',
    points: [
      { year: 2019, value: 9.22 }, { year: 2020, value: 10.19 },
      { year: 2021, value: 9.71 }, { year: 2022, value: 9.57 },
      { year: 2023, value: 9.36 }, { year: 2024, value: 8.57 },
    ],
  },
  unemployment: {
    title: 'Tingkat pengangguran terbuka (%, Agustus)',
    unit: '%',
    source: 'BPS, Berita Resmi Statistik 2024',
    points: [
      { year: 2019, value: 5.28 }, { year: 2020, value: 7.07 },
      { year: 2021, value: 6.49 }, { year: 2022, value: 5.86 },
      { year: 2023, value: 5.32 }, { year: 2024, value: 4.91 },
    ],
  },
  population: {
    title: 'Jumlah penduduk (juta jiwa, pertengahan tahun)',
    unit: 'juta jiwa',
    source: 'BPS, Sensus Penduduk 2020 dan Proyeksi Penduduk',
    points: [
      { year: 2020, value: 270.2 }, { year: 2021, value: 272.68 },
      { year: 2022, value: 275.77 }, { year: 2023, value: 278.69 },
      { year: 2024, value: 281.6 },
    ],
  },
  gdpNominal: {
    title: 'PDB atas dasar harga berlaku (Rp triliun)',
    unit: 'Rp triliun',
    source: 'BPS, Berita Resmi Statistik 5 Februari 2025',
    points: [
      { year: 2019, value: 15833.9 }, { year: 2020, value: 15434.2 },
      { year: 2021, value: 16976.7 }, { year: 2022, value: 19588.4 },
      { year: 2023, value: 20892.4 }, { year: 2024, value: 22139.0 },
    ],
  },
  hdi: {
    title: 'Indeks Pembangunan Manusia (IPM)',
    unit: 'poin',
    source: 'BPS, Berita Resmi Statistik 15 November 2024',
    points: [
      { year: 2020, value: 71.94 }, { year: 2021, value: 72.29 },
      { year: 2022, value: 73.77 }, { year: 2023, value: 74.39 },
      { year: 2024, value: 75.02 },
    ],
  },
};

// Lapangan usaha dengan pertumbuhan tertinggi 2024 (BPS).
export const SECTOR_GROWTH = [
  { sector: 'Jasa lainnya', growth: 9.8 },
  { sector: 'Transportasi dan pergudangan', growth: 8.69 },
  { sector: 'Penyediaan akomodasi dan makan minum', growth: 8.56 },
  { sector: 'Jasa perusahaan', growth: 7.2 },
  { sector: 'Informasi dan komunikasi', growth: 6.9 },
];

// Komponen pengeluaran PDB 2024 (pertumbuhan c-to-c, BPS).
export const EXPENDITURE = [
  { component: 'Konsumsi rumah tangga', growth: 4.94, share: '53,1% PDB' },
  { component: 'Konsumsi pemerintah', growth: 6.61, share: '7,6% PDB' },
  { component: 'Pembentukan modal tetap bruto', growth: 4.61, share: '29,6% PDB' },
  { component: 'Ekspor barang dan jasa', growth: 6.51, share: '21,9% PDB' },
  { component: 'Impor barang dan jasa', growth: 7.54, share: '19,8% PDB' },
];

// Neraca perdagangan 2024 (BPS, rilis Januari 2025).
export const TRADE = {
  exports: 264.7, imports: 233.66, surplus: 31.04, unit: 'miliar dolar AS',
  source: 'BPS, Berita Resmi Statistik Januari 2025',
};

// Struktur umur 2024 (perkiraan PBB, World Population Prospects 2024).
export const AGE_STRUCTURE = [
  { band: '0–14 tahun', share: 24.6 },
  { band: '15–64 tahun', share: 68.5 },
  { band: '65 tahun ke atas', share: 6.9 },
];

// 12 provinsi berpenduduk terbanyak, proyeksi BPS pertengahan 2024 (juta jiwa).
export const PROVINCES = [
  { name: 'Jawa Barat', pop: 49.94, capital: 'Bandung' },
  { name: 'Jawa Timur', pop: 41.81, capital: 'Surabaya' },
  { name: 'Jawa Tengah', pop: 37.89, capital: 'Semarang' },
  { name: 'Sumatera Utara', pop: 15.59, capital: 'Medan' },
  { name: 'Banten', pop: 12.43, capital: 'Serang' },
  { name: 'DKI Jakarta', pop: 10.68, capital: 'Jakarta' },
  { name: 'Sulawesi Selatan', pop: 9.36, capital: 'Makassar' },
  { name: 'Lampung', pop: 9.22, capital: 'Bandar Lampung' },
  { name: 'Sumatera Selatan', pop: 8.84, capital: 'Palembang' },
  { name: 'Riau', pop: 6.91, capital: 'Pekanbaru' },
  { name: 'Sumatera Barat', pop: 6.08, capital: 'Padang' },
  { name: 'Kalimantan Barat', pop: 5.92, capital: 'Pontianak' },
];

// Fakta singkat lain yang terverifikasi.
export const FACTS = [
  { label: 'PDB per kapita', value: 'Rp78,6 juta', note: 'setara US$4.960 — BPS, 2024' },
  { label: 'PDB (Bank Dunia)', value: 'US$1.396 T', note: 'PDB nominal 2024, World Bank WDI' },
  { label: 'PDB per kapita (PPP)', value: 'US$16.515', note: 'World Bank WDI, 2024' },
  { label: 'Usia median', value: '30,1 tahun', note: 'UN World Population Prospects 2024' },
  { label: 'Pengguna internet', value: '221,6 juta', note: '79,5% penduduk — APJII, 2024' },
  { label: 'Kurs rata-rata', value: 'Rp15.847', note: 'per dolar AS, rata-rata 2024' },
  { label: 'Pendapatan negara (APBN)', value: 'Rp2.850,6 T', note: 'realisasi 2024' },
  { label: 'Belanja negara (APBN)', value: 'Rp3.359,7 T', note: 'realisasi 2024' },
  { label: 'Harapan lama sekolah', value: '13,21 tahun', note: 'BPS, 2024' },
  { label: 'Rata-rata lama sekolah', value: '8,85 tahun', note: 'BPS, 2024 (penduduk 25+)' },
];

export const SOURCES = [
  { name: 'Badan Pusat Statistik (BPS)', what: 'Pertumbuhan ekonomi, inflasi, kemiskinan, pengangguran, penduduk, IPM, perdagangan, APBN', note: 'Berita Resmi Statistik 2024–2025' },
  { name: 'Bank Dunia — World Development Indicators', what: 'PDB nominal dan per kapita, PDB PPP', note: 'Data tahun 2024' },
  { name: 'Perserikatan Bangsa-Bangsa — World Population Prospects 2024', what: 'Jumlah penduduk, usia median, struktur umur', note: 'Revisi 2024' },
  { name: 'APJII — Survei Penetrasi Internet Indonesia 2024', what: 'Jumlah pengguna internet', note: 'Survei 2024' },
];

// views.js — setiap halaman situs sebagai fungsi yang mengembalikan HTML
// dan memasang grafiknya setelah dirender. Semua angka berasal dari data.js.

import { KPI, SERIES, SECTOR_GROWTH, EXPENDITURE, TRADE, AGE_STRUCTURE, PROVINCES, FACTS, SOURCES } from './data.js';
import { lineChart, barChart, donutChart } from './charts.js';

function kpiCards() {
  return `<section class="kpis" aria-label="Angka utama">
    ${KPI.map((k) => `<article class="kpi">
      <p class="kpi-label">${k.label}</p>
      <p class="kpi-value">${k.value}</p>
      <p class="kpi-sub">${k.sub} · ${k.source}</p>
    </article>`).join('')}
  </section>`;
}

function sourceNote(text) {
  return `<p class="src">Sumber: ${text}</p>`;
}

function sectionHead(kicker, title, lead) {
  return `<header class="page-head">
    <p class="kicker">${kicker}</p>
    <h1>${title}</h1>
    <p class="lead">${lead}</p>
  </header>`;
}

// ---- Beranda ----
export function homeView() {
  const top5 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 5);
  return {
    html: `
    <section class="hero">
      <p class="kicker">Portal Statistik Indonesia · Data 2024</p>
      <h1>Indonesia dalam angka,<br>terbuka untuk semua.</h1>
      <p class="lead">Penduduk, ekonomi, kesehatan, pendidikan, dan daerah — dirangkum dari
      publikasi resmi Badan Pusat Statistik, Bank Dunia, dan PBB, dalam satu
      tempat yang mudah dijelajahi.</p>
      <p class="hero-links">
        <a class="btn" href="#/ekonomi">Jelajahi ekonomi</a>
        <a class="btn ghost" href="#/daerah">Lihat data provinsi</a>
      </p>
    </section>
    ${kpiCards()}
    <section class="panel">
      <div class="panel-head">
        <h2 id="trend-title">Tren nasional 2019–2024</h2>
        <div class="tabs" role="tablist" aria-label="Pilih indikator">
          <button class="tab active" data-metric="gdpGrowth">Pertumbuhan ekonomi</button>
          <button class="tab" data-metric="inflation">Inflasi</button>
          <button class="tab" data-metric="poverty">Kemiskinan</button>
          <button class="tab" data-metric="unemployment">Pengangguran</button>
        </div>
      </div>
      <div class="chart-box" id="trend-chart"></div>
      <p class="src" id="trend-source"></p>
    </section>
    <div class="duo">
      <section class="panel">
        <h2>Penduduk terus bertambah</h2>
        <div class="chart-box" id="pop-chart"></div>
        ${sourceNote(SERIES.population.source)}
      </section>
      <section class="panel">
        <h2>Provinsi terpadat</h2>
        <ol class="ranked">
          ${top5.map((p, i) => `<li><span class="rank">${i + 1}</span>
            <span class="rname">${p.name}</span>
            <span class="rval">${p.pop.toLocaleString('id-ID')} jt jiwa</span></li>`).join('')}
        </ol>
        <p><a class="morelink" href="#/daerah">Lihat semua provinsi →</a></p>
        ${sourceNote('BPS, Proyeksi Penduduk pertengahan 2024')}
      </section>
    </div>
    <section class="panel">
      <h2>Sekilas Indonesia 2024</h2>
      <dl class="facts">
        ${FACTS.slice(0, 6).map((f) => `<div><dt>${f.label}</dt><dd>${f.value}</dd><dd class="fnote">${f.note}</dd></div>`).join('')}
      </dl>
    </section>`,
    mount(root) {
      const chartBox = root.querySelector('#trend-chart');
      const srcEl = root.querySelector('#trend-source');
      const titleEl = root.querySelector('#trend-title');
      const draw = (key) => {
        const s = SERIES[key];
        chartBox.replaceChildren(lineChart(s));
        srcEl.textContent = 'Sumber: ' + s.source;
        titleEl.textContent = 'Tren nasional: ' + s.title;
      };
      draw('gdpGrowth');
      root.querySelectorAll('.tab').forEach((btn) => {
        btn.addEventListener('click', () => {
          root.querySelectorAll('.tab').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          draw(btn.dataset.metric);
        });
      });
      root.querySelector('#pop-chart').replaceChildren(
        barChart(SERIES.population.points.map((p) => ({ label: String(p.year), value: p.value })), { unit: 'juta jiwa', height: 250 }),
      );
    },
  };
}

// ---- Penduduk ----
export function populationView() {
  return {
    html: `
    ${sectionHead('Penduduk & demografi', 'Siapa penduduk Indonesia?', '281,6 juta jiwa pada pertengahan 2024 — negara berpenduduk terbanyak keempat di dunia, dengan usia median 30,1 tahun.')}
    ${kpiCards()}
    <div class="duo">
      <section class="panel">
        <h2>Jumlah penduduk 2020–2024</h2>
        <div class="chart-box" id="pop-chart"></div>
        ${sourceNote(SERIES.population.source)}
      </section>
      <section class="panel">
        <h2>Struktur umur 2024</h2>
        <div class="donut-wrap">
          <div id="age-donut"></div>
          <ul class="legend">
            ${AGE_STRUCTURE.map((a, i) => `<li><span class="sw s${i}"></span>${a.band} — <strong>${a.share.toLocaleString('id-ID')}%</strong></li>`).join('')}
          </ul>
        </div>
        <p>68,5% penduduk berada pada usia produktif (15–64 tahun) — jendela bonus demografi yang masih terbuka.</p>
        ${sourceNote('PBB, World Population Prospects 2024 (perkiraan)')}
      </section>
    </div>
    <section class="panel">
      <h2>Fakta demografi</h2>
      <dl class="facts">
        ${FACTS.filter((f) => ['Usia median', 'Pengguna internet', 'Harapan lama sekolah', 'Rata-rata lama sekolah'].includes(f.label))
          .map((f) => `<div><dt>${f.label}</dt><dd>${f.value}</dd><dd class="fnote">${f.note}</dd></div>`).join('')}
      </dl>
    </section>`,
    mount(root) {
      root.querySelector('#pop-chart').replaceChildren(
        barChart(SERIES.population.points.map((p) => ({ label: String(p.year), value: p.value })), { unit: 'juta jiwa', height: 260 }),
      );
      root.querySelector('#age-donut').replaceChildren(donutChart(AGE_STRUCTURE));
    },
  };
}

// ---- Ekonomi ----
export function economyView() {
  return {
    html: `
    ${sectionHead('Ekonomi', 'Ekonomi terbesar di Asia Tenggara', 'PDB Rp22.139 triliun pada 2024 dengan pertumbuhan 5,03% — ekonomi Indonesia tumbuh stabil di kisaran 5% selama tiga tahun terakhir.')}
    <section class="panel">
      <div class="panel-head"><h2>Pertumbuhan ekonomi 2019–2024</h2></div>
      <div class="chart-box" id="growth-chart"></div>
      ${sourceNote(SERIES.gdpGrowth.source + '. Anjlok 2020 adalah dampak pandemi COVID-19.')}
    </section>
    <div class="duo">
      <section class="panel">
        <h2>PDB atas dasar harga berlaku</h2>
        <div class="chart-box" id="gdp-chart"></div>
        ${sourceNote(SERIES.gdpNominal.source)}
      </section>
      <section class="panel">
        <h2>Inflasi tahunan</h2>
        <div class="chart-box" id="inf-chart"></div>
        ${sourceNote(SERIES.inflation.source)}
      </section>
    </div>
    <div class="duo">
      <section class="panel">
        <h2>Lapangan usaha tumbuh tercepat 2024</h2>
        <div class="chart-box" id="sector-chart"></div>
        ${sourceNote('BPS, Berita Resmi Statistik 5 Februari 2025')}
      </section>
      <section class="panel">
        <h2>Perdagangan luar negeri 2024</h2>
        <dl class="facts">
          <div><dt>Ekspor</dt><dd>US$${TRADE.exports.toLocaleString('id-ID')} M</dd><dd class="fnote">naik 2,29% dari 2023</dd></div>
          <div><dt>Impor</dt><dd>US$${TRADE.imports.toLocaleString('id-ID')} M</dd></div>
          <div><dt>Surplus neraca dagang</dt><dd>US$${TRADE.surplus.toLocaleString('id-ID')} M</dd></div>
        </dl>
        ${sourceNote(TRADE.source)}
        <h2 class="sub">Dari sisi pengeluaran (tumbuh 2024)</h2>
        <table class="data">
          <thead><tr><th>Komponen</th><th>Pertumbuhan</th><th>Porsi PDB</th></tr></thead>
          <tbody>
            ${EXPENDITURE.map((e) => `<tr><td>${e.component}</td><td>${e.growth.toLocaleString('id-ID')}%</td><td>${e.share}</td></tr>`).join('')}
          </tbody>
        </table>
        ${sourceNote('BPS, Berita Resmi Statistik 5 Februari 2025')}
      </section>
    </div>`,
    mount(root) {
      root.querySelector('#growth-chart').replaceChildren(lineChart(SERIES.gdpGrowth));
      root.querySelector('#gdp-chart').replaceChildren(
        barChart(SERIES.gdpNominal.points.map((p) => ({ label: String(p.year), value: p.value })), { unit: 'Rp triliun', height: 240 }),
      );
      root.querySelector('#inf-chart').replaceChildren(lineChart(SERIES.inflation));
      root.querySelector('#sector-chart').replaceChildren(
        barChart(SECTOR_GROWTH.map((s) => ({ label: s.sector, value: s.growth })), { unit: '%', height: 240 }),
      );
    },
  };
}

// ---- Sosial: kesehatan, pendidikan, kesejahteraan ----
export function socialView() {
  return {
    html: `
    ${sectionHead('Kesehatan, pendidikan & kesejahteraan', 'Manusia di balik angka', 'IPM Indonesia 2024 mencapai 75,02 — kategori tinggi — didorong umur harapan hidup 74,15 tahun dan rata-rata lama sekolah 8,85 tahun.')}
    <div class="duo">
      <section class="panel">
        <h2>IPM 2020–2024</h2>
        <div class="chart-box" id="hdi-chart"></div>
        ${sourceNote(SERIES.hdi.source)}
      </section>
      <section class="panel">
        <h2>Kemiskinan menurun</h2>
        <div class="chart-box" id="pov-chart"></div>
        ${sourceNote(SERIES.poverty.source)}
      </section>
    </div>
    <div class="duo">
      <section class="panel">
        <h2>Pengangguran terbuka</h2>
        <div class="chart-box" id="unemp-chart"></div>
        ${sourceNote(SERIES.unemployment.source + '. Sebanyak 57,95% pekerja masih berada di sektor informal (Agustus 2024).')}
      </section>
      <section class="panel">
        <h2>Pendidikan 2024</h2>
        <dl class="facts">
          <div><dt>Harapan lama sekolah</dt><dd>13,21 tahun</dd><dd class="fnote">BPS, 2024</dd></div>
          <div><dt>Rata-rata lama sekolah</dt><dd>8,85 tahun</dd><dd class="fnote">penduduk 25+, setara SMP — BPS, 2024</dd></div>
          <div><dt>Umur harapan hidup</dt><dd>74,15 tahun</dd><dd class="fnote">saat lahir — BPS, 2024</dd></div>
          <div><dt>Jaminan kesehatan</dt><dd>75,48%</dd><dd class="fnote">penduduk punya jaminan kesehatan — BPS, 2024</dd></div>
        </dl>
        <p>Kemiskinan turun dari 9,22% (2019) menjadi 8,57% (September 2024), dan garis kemiskinan nasional pada Maret 2026 tercatat Rp669.235 per kapita per bulan.</p>
      </section>
    </div>`,
    mount(root) {
      root.querySelector('#hdi-chart').replaceChildren(lineChart(SERIES.hdi));
      root.querySelector('#pov-chart').replaceChildren(lineChart(SERIES.poverty));
      root.querySelector('#unemp-chart').replaceChildren(lineChart(SERIES.unemployment));
    },
  };
}

// ---- Daerah ----
export function regionsView() {
  const total = PROVINCES.reduce((s, p) => s + p.pop, 0);
  return {
    html: `
    ${sectionHead('Daerah', '38 provinsi, satu Indonesia', 'Dua belas provinsi berpenduduk terbanyak di bawah ini — Jawa Barat, Jawa Timur, dan Jawa Tengah saja menampung hampir separuh penduduk Indonesia.')}
    <section class="panel">
      <div class="panel-head">
        <h2>Provinsi berpenduduk terbanyak 2024</h2>
        <label class="search">Cari provinsi
          <input type="search" id="prov-search" placeholder="mis. Jawa, Sumatera…" autocomplete="off">
        </label>
      </div>
      <div class="table-wrap">
        <table class="data" id="prov-table">
          <thead><tr>
            <th><button class="sort" data-key="rank">No.</button></th>
            <th><button class="sort" data-key="name">Provinsi</button></th>
            <th><button class="sort" data-key="capital">Ibu kota</button></th>
            <th><button class="sort" data-key="pop">Penduduk (jt jiwa)</button></th>
            <th><button class="sort" data-key="share">Porsi nasional</button></th>
          </tr></thead>
          <tbody id="prov-body"></tbody>
        </table>
      </div>
      <p class="src" id="prov-count"></p>
      ${sourceNote('BPS, Proyeksi Penduduk pertengahan 2024. Tabel ini memuat 12 provinsi teratas; klik judul kolom untuk mengurutkan.')}
    </section>`,
    mount(root) {
      const body = root.querySelector('#prov-body');
      const countEl = root.querySelector('#prov-count');
      const search = root.querySelector('#prov-search');
      let sortKey = 'rank', sortDir = 1;
      const rows = PROVINCES.map((p, i) => ({
        ...p, rank: i + 1, share: (p.pop / 281.6) * 100,
      }));
      const render = () => {
        const q = search.value.trim().toLowerCase();
        let list = rows.filter((r) => !q || r.name.toLowerCase().includes(q) || r.capital.toLowerCase().includes(q));
        list = [...list].sort((a, b) => {
          const av = a[sortKey], bv = b[sortKey];
          return (typeof av === 'string' ? av.localeCompare(bv, 'id') : av - bv) * sortDir;
        });
        body.innerHTML = list.map((r) => `<tr>
          <td>${r.rank}</td><td><strong>${r.name}</strong></td><td>${r.capital}</td>
          <td class="num">${r.pop.toLocaleString('id-ID')}</td>
          <td class="num">${r.share.toLocaleString('id-ID', { maximumFractionDigits: 1 })}%</td>
        </tr>`).join('') || `<tr><td colspan="5">Tidak ada provinsi yang cocok dengan “${search.value}”.</td></tr>`;
        countEl.textContent = `Menampilkan ${list.length} dari 12 provinsi (total ${total.toLocaleString('id-ID')} juta jiwa).`;
      };
      root.querySelectorAll('.sort').forEach((btn) => {
        btn.addEventListener('click', () => {
          const key = btn.dataset.key;
          if (sortKey === key) sortDir *= -1; else { sortKey = key; sortDir = key === 'name' || key === 'capital' ? 1 : -1; }
          render();
        });
      });
      search.addEventListener('input', render);
      render();
    },
  };
}

// ---- Sumber data ----
export function sourcesView() {
  return {
    html: `
    ${sectionHead('Sumber data & metodologi', 'Dari mana angka-angka ini?', 'Setiap angka di situs ini berasal dari publikasi resmi. NusaStat adalah situs independen — bukan situs resmi BPS — dan menyajikan ulang data publik agar mudah dijelajahi.')}
    <section class="panel">
      <h2>Daftar sumber</h2>
      <table class="data">
        <thead><tr><th>Sumber</th><th>Data yang dipakai</th><th>Catatan</th></tr></thead>
        <tbody>
          ${SOURCES.map((s) => `<tr><td><strong>${s.name}</strong></td><td>${s.what}</td><td>${s.note}</td></tr>`).join('')}
        </tbody>
      </table>
    </section>
    <section class="panel">
      <h2>Metodologi singkat</h2>
      <ul class="notes">
        <li>Pertumbuhan ekonomi dihitung dari PDB atas dasar harga konstan 2010 (c-to-c, year-on-year penuh).</li>
        <li>Inflasi memakai Indeks Harga Konsumen (IHK) dan dilaporkan year-on-year per Desember.</li>
        <li>Tingkat kemiskinan memakai garis kemiskinan BPS dan diukur tiap Maret dan September.</li>
        <li>Pengangguran terbuka diukur dari Survei Angkatan Kerja Nasional (Sakernas) tiap Februari dan Agustus.</li>
        <li>IPM menggabungkan umur harapan hidup, harapan dan rata-rata lama sekolah, serta pengeluaran riil per kapita yang disesuaikan.</li>
        <li>Angka penduduk 2024 adalah proyeksi pertengahan tahun BPS berbasis Sensus Penduduk 2020.</li>
      </ul>
      <p class="src">Terakhir diperbarui ${'26 November 2026'}. Bila menemukan angka yang keliru, periksa publikasi sumbernya — angka di sini mengikuti rilis resmi tersebut.</p>
    </section>`,
    mount() {},
  };
}

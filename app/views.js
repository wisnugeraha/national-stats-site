// views.js — semua halaman NusaData. Setiap halaman mengembalikan HTML lengkap
// (tabel + grafik + penjelasan) dan memasang kontrolnya sendiri lewat bindView().
import { SERIES, YEARS, PROVINCES, AGE_STRUCTURE_2024, TOP_SECTORS_2024, UNEMPLOYMENT_BY_EDUCATION_2024, MONTHLY_INFLATION_2024, formatId } from "./data.js";
import { barChart, lineChart, horizontalBarChart } from "./charts.js";

const SRC = "BPS, 2024";
const fmt1 = (v) => v.toLocaleString("id-ID", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const fmt2 = (v) => v.toLocaleString("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function kpiCard(title, value, unit, note, delta) {
  return `<article class="kpi"><h3>${title}</h3><div class="value">${value} <span class="unit">${unit}</span></div><p>${delta || ""}${note}</p><p class="source">Sumber: ${SRC}</p></article>`;
}

function pageHead(title, intro) {
  return `<div class="page-head"><h1>${title}</h1><p>${intro}</p></div>`;
}

function yearSlice(key, fromYear) {
  const s = SERIES[key];
  const idx = YEARS.indexOf(fromYear);
  return { labels: YEARS.slice(idx).map(String), values: s.values.slice(idx) };
}

// ---------- BERANDA ----------
export function homeView() {
  const gdp = yearSlice("gdpGrowth", 2019);
  const inf = yearSlice("inflation", 2019);
  const topPop = [...PROVINCES].sort((a, b) => b.population - a.population).slice(0, 5)
    .map((p) => ({ label: p.name, value: p.population }));
  return `
  <div class="hero">
    <h1>Indonesia dalam angka, 2024</h1>
    <p class="lede">Penduduk 281,6 juta jiwa, ekonomi Rp22.139 triliun, inflasi 1,57%. NusaData merangkum angka-angka pokok Indonesia dari publikasi Badan Pusat Statistik — lengkap dengan sumber dan tahunnya.</p>
    <p class="hero-meta">Seluruh angka di situs ini berasal dari BPS. Situs ini disusun independen dan bukan situs resmi BPS.</p>
    <div class="hero-chips">
      <a href="#/population">👥 Penduduk</a><a href="#/economy">📈 Ekonomi</a><a href="#/employment">💼 Ketenagakerjaan</a><a href="#/prices">🏷️ Harga</a><a href="#/regions">🗺️ Provinsi</a>
    </div>
  </div>
  <section class="block" aria-label="Indikator utama">
    <div class="kpi-grid">
      ${kpiCard("Penduduk", "281,6", "juta jiwa", "Naik dari 278,7 juta pada 2023.", `<span class="delta-up">▲ +1,0%</span> `)}
      ${kpiCard("PDB", "Rp22.139", "triliun", "Tumbuh 5,03% dibanding 2023.", `<span class="delta-up">▲ +5,03%</span> `)}
      ${kpiCard("PDB per kapita", "Rp78,6", "juta", "Setara sekitar US$4.960.", `<span class="delta-up">▲ +4,8%</span> `)}
      ${kpiCard("Inflasi (Des, y-on-y)", "1,57", "%", "Terendah dalam enam tahun terakhir.", `<span class="delta-down">▼ dari 2,61%</span> `)}
      ${kpiCard("Pengangguran (Agu)", "4,91", "%", "7,47 juta orang menganggur.", `<span class="delta-up">▼ dari 5,32%</span> `)}
      ${kpiCard("Kemiskinan (Sep)", "8,57", "%", "24,06 juta penduduk miskin.", `<span class="delta-up">▼ dari 9,36%</span> `)}
    </div>
  </section>
  <section class="block">
    <h2>Pertumbuhan ekonomi 2019–2024</h2>
    <p class="intro">PDB tumbuh di atas 5% tiga tahun berturut-turut setelah kontraksi pandemi 2020.</p>
    <div class="panel"><div class="chart-wrap">${barChart({ labels: gdp.labels, values: gdp.values, unit: "%", format: fmt2 })}</div>
    <p class="chart-note">Pertumbuhan PDB riil, persen y-on-y. Sumber: ${SRC}.</p></div>
  </section>
  <section class="block">
    <h2>Inflasi mereda 2019–2024</h2>
    <p class="intro">Setelah melonjak ke 5,51% pada Desember 2022, inflasi turun ke 1,57% pada Desember 2024.</p>
    <div class="panel"><div class="chart-wrap">${lineChart({ labels: inf.labels, values: inf.values, unit: "%", format: fmt2 })}</div>
    <p class="chart-note">Inflasi IHK Desember, y-on-y. Sumber: ${SRC}.</p></div>
  </section>
  <section class="block">
    <h2>Sorotan provinsi</h2>
    <p class="intro">Lima provinsi berpenduduk terbanyak — tiga di antaranya di Pulau Jawa.</p>
    <div class="two-col">
      <div class="panel"><h3>Penduduk terbanyak, 2024</h3><div class="chart-wrap">${horizontalBarChart({ rows: topPop, height: 250, unit: " jt jiwa", format: fmt2 })}</div>
      <p class="chart-note">Juta jiwa. Sumber: ${SRC}.</p></div>
      <div class="panel"><h3>Yang perlu diketahui</h3>
        <ul class="rank-list">
          <li><span>🏙️ PDRB terbesar</span><b>DKI Jakarta · Rp3.679 T</b></li>
          <li><span>📈 Ekonomi daerah tercepat</span><b>Maluku Utara · +13,73%</b></li>
          <li><span>🎓 IPM tertinggi</span><b>DKI Jakarta · 83,32</b></li>
          <li><span>⚠️ Kemiskinan tertinggi</span><b>Papua Pegunungan · 29,66%</b></li>
          <li><span>💼 Pengangguran tertinggi</span><b>Jawa Barat · 6,75%</b></li>
        </ul>
        <p><a href="#/regions">Lihat semua provinsi →</a></p>
      </div>
    </div>
  </section>`;
}

// ---------- PENDUDUK ----------
export function populationView() {
  return `
  ${pageHead("Penduduk", "Indonesia adalah negara berpenduduk terbesar keempat di dunia. Hampir 56% penduduk tinggal di Pulau Jawa, dan hampir 69% berada pada usia produktif.")}
  <section class="block"><div class="kpi-grid">
    ${kpiCard("Jumlah penduduk 2024", "281,6", "juta jiwa", "Proyeksi pertengahan tahun BPS.")}
    ${kpiCard("Laju tumbuh 2023–2024", "1,04", "% per tahun", "Melambat dari era 1970-an yang di atas 2%.")}
    ${kpiCard("Usia produktif (15–64)", "68,9", "%", "Bonus demografi: rasio ketergantungan 45,2.")}
  </div></section>
  <section class="block">
    <h2>Pertumbuhan penduduk 2019–2024</h2>
    <div class="panel">
      <div class="controls"><label for="popRange">Rentang tahun:</label>
        <select id="popRange"><option value="2019">2019–2024</option><option value="2021">2021–2024</option></select>
      </div>
      <div class="chart-wrap" id="popChart">${barChart({ labels: YEARS.map(String), values: SERIES.population.values, unit: " jt jiwa", format: fmt1 })}</div>
      <p class="chart-note">Juta jiwa. Sensus 2020: 270,2 juta jiwa. Sumber: ${SRC}.</p>
    </div>
  </section>
  <section class="block"><h2>Struktur umur 2024</h2>
    <div class="two-col">
      <div class="panel"><div class="chart-wrap">${horizontalBarChart({ rows: AGE_STRUCTURE_2024.map((a) => ({ label: a.group, value: a.share })), height: 190, unit: "%", format: fmt1 })}</div>
      <p class="chart-note">Persen dari total penduduk. Sumber: ${SRC}.</p></div>
      <div class="panel"><h3>Membaca angkanya</h3>
        <p>Sebanyak 68,9% penduduk berusia 15–64 tahun — masa bonus demografi. Artinya, setiap 100 penduduk usia produktif menanggung sekitar 45 penduduk usia non-produktif (anak dan lansia).</p>
        <p>Kelompok 65 tahun ke atas sudah 7,1% dan terus membesar: Indonesia bergerak menuju masyarakat menua (ageing society) dalam satu dekade ke depan.</p>
      </div>
    </div>
  </section>
  <section class="block"><h2>Tabel: penduduk, kemiskinan &amp; IPM</h2>
    <div class="panel"><div class="chart-wrap"><table class="data">
      <thead><tr><th>Tahun</th><th class="num">Penduduk (juta)</th><th class="num">Miskin (%)</th><th class="num">IPM</th></tr></thead>
      <tbody>${YEARS.map((y, i) => `<tr${i === YEARS.length - 1 ? ' class="best"' : ""}><td>${y}</td><td class="num">${fmt1(SERIES.population.values[i])}</td><td class="num">${fmt2(SERIES.poverty.values[i])}</td><td class="num">${fmt2(SERIES.hdi.values[i])}</td></tr>`).join("")}</tbody>
    </table></div>
    <p class="chart-note">Kemiskinan September, IPM tahun berjalan. Sumber: ${SRC}.</p></div>
  </section>`;
}

// ---------- EKONOMI ----------
export function economyView() {
  const sectors = TOP_SECTORS_2024.map((s) => ({ label: s.sector, value: s.share }));
  return `
  ${pageHead("Ekonomi", "PDB Indonesia 2024 mencapai Rp22.139 triliun dengan pertumbuhan 5,03%. Industri pengolahan tetap menjadi lapangan usaha terbesar, disusul perdagangan dan pertanian.")}
  <section class="block"><div class="kpi-grid">
    ${kpiCard("PDB 2024", "Rp22.139", "triliun", "Atas dasar harga berlaku.")}
    ${kpiCard("Pertumbuhan 2024", "5,03", "%", "Konsumsi rumah tangga tumbuh 4,94%.")}
    ${kpiCard("PDB per kapita 2024", "Rp78,6", "juta", "Naik dari Rp75,0 juta pada 2023.")}
  </div></section>
  <section class="block"><h2>Pertumbuhan ekonomi</h2>
    <div class="panel">
      <div class="tabs" role="group" aria-label="Rentang tahun pertumbuhan">
        <button type="button" data-growth-range="2019" aria-pressed="true">2019–2024</button>
        <button type="button" data-growth-range="2022" aria-pressed="false">2022–2024</button>
      </div>
      <div class="chart-wrap" id="growthChart">${barChart({ labels: YEARS.map(String), values: SERIES.gdpGrowth.values, unit: "%", format: fmt2 })}</div>
      <p class="chart-note">Pertumbuhan PDB riil, persen y-on-y. Kontraksi 2020 (-2,07%) adalah dampak pandemi. Sumber: ${SRC}.</p>
    </div>
  </section>
  <section class="block"><h2>PDB nominal terus membesar</h2>
    <div class="panel"><div class="chart-wrap">${lineChart({ labels: YEARS.map(String), values: SERIES.gdpNominal.values, unit: " Rp T", format: (v) => v.toLocaleString("id-ID") })}</div>
    <p class="chart-note">PDB atas dasar harga berlaku, Rp triliun. Sumber: ${SRC}.</p></div>
  </section>
  <section class="block"><h2>Lapangan usaha terbesar 2024</h2>
    <div class="two-col">
      <div class="panel"><div class="chart-wrap">${horizontalBarChart({ rows: sectors, height: 260, unit: "%", format: fmt2 })}</div>
      <p class="chart-note">Pangsa terhadap PDB, persen. Sumber: ${SRC}.</p></div>
      <div class="panel"><div class="chart-wrap"><table class="data">
        <thead><tr><th>Lapangan usaha</th><th class="num">Pangsa (%)</th></tr></thead>
        <tbody>${TOP_SECTORS_2024.map((s) => `<tr><td>${s.sector}</td><td class="num">${fmt2(s.share)}</td></tr>`).join("")}</tbody>
      </table></div>
      <p class="chart-note">Lima lapangan usaha ini menyumbang 62,99% PDB 2024. Sumber: ${SRC}.</p></div>
    </div>
  </section>`;
}

// ---------- KETENAGAKERJAAN ----------
export function employmentView() {
  return `
  ${pageHead("Ketenagakerjaan", "Angkatan kerja Indonesia mencapai 152,11 juta orang pada Agustus 2024. Pengangguran turun ke 4,91% — terendah sejak 2019 — tetapi lulusan SMK masih paling sulit terserap.")}
  <section class="block"><div class="kpi-grid">
    ${kpiCard("Angkatan kerja (Agu 2024)", "152,11", "juta orang", "TPAK 68,02%.")}
    ${kpiCard("Penduduk bekerja", "144,64", "juta orang", "Naik 4,79 juta dari Agustus 2023.")}
    ${kpiCard("Pengangguran", "7,47", "juta orang", "TPT 4,91%, turun 0,41 poin.")}
  </div></section>
  <section class="block"><h2>Pengangguran menurun 2019–2024</h2>
    <div class="panel"><div class="chart-wrap">${lineChart({ labels: YEARS.map(String), values: SERIES.unemployment.values, unit: "%", format: fmt2 })}</div>
    <p class="chart-note">Tingkat Pengangguran Terbuka, Agustus tiap tahun. Puncak 7,07% pada 2020 saat pandemi. Sumber: ${SRC}.</p></div>
  </section>
  <section class="block"><h2>Pengangguran menurut pendidikan, Agustus 2024</h2>
    <div class="two-col">
      <div class="panel"><div class="chart-wrap">${horizontalBarChart({ rows: UNEMPLOYMENT_BY_EDUCATION_2024.map((e) => ({ label: e.level, value: e.tpt })), height: 280, unit: "%", format: fmt2 })}</div>
      <p class="chart-note">TPT menurut pendidikan tertinggi yang ditamatkan. Sumber: ${SRC}.</p></div>
      <div class="panel"><h3>Membaca angkanya</h3>
        <p>Lulusan SMK mencatat TPT tertinggi (9,01%), diikuti SMA (7,05%). Sebaliknya, lulusan SD ke bawah hanya 2,57% — bukan karena mudah mendapat kerja, melainkan karena sebagian besar bekerja di sektor informal dan pertanian.</p>
        <div class="callout"><p><strong>Provinsi tertinggi:</strong> Jawa Barat 6,75%, Banten 6,68%, DKI Jakarta 6,21% (Agustus 2024).</p><p><strong>Provinsi terendah:</strong> Papua Pegunungan 1,32%, Bali 1,79%, NTB 2,73%.</p></div>
        <p><a href="#/regions">Bandingkan antarprovinsi →</a></p>
      </div>
    </div>
  </section>`;
}

// ---------- HARGA & INFLASI ----------
export function pricesView() {
  const months = MONTHLY_INFLATION_2024.map((m) => m.month);
  const mvals = MONTHLY_INFLATION_2024.map((m) => m.value);
  return `
  ${pageHead("Harga & Inflasi", "Inflasi 2024 melandai sepanjang tahun: dari 2,57% pada Januari menjadi 1,57% pada Desember. Kelompok makanan menjadi penyumbang utama, terutama beras dan cabai.")}
  <section class="block"><div class="kpi-grid">
    ${kpiCard("Inflasi Desember 2024", "1,57", "% y-on-y", "Terendah sejak 2019.")}
    ${kpiCard("Inflasi tertinggi 2024", "3,05", "% (Maret)", "Dipicu harga pangan saat Ramadan.")}
    ${kpiCard("Inflasi Desember 2022", "5,51", "% y-on-y", "Puncak pasca penyesuaian harga BBM.")}
  </div></section>
  <section class="block"><h2>Inflasi bulanan 2024</h2>
    <div class="panel"><div class="chart-wrap">${lineChart({ labels: months, values: mvals, unit: "%", format: fmt2 })}</div>
    <p class="chart-note">Inflasi IHK y-on-y tiap bulan, 2024. Sumber: ${SRC}.</p></div>
  </section>
  <section class="block"><h2>Inflasi akhir tahun 2019–2024</h2>
    <div class="two-col">
      <div class="panel"><div class="chart-wrap">${barChart({ labels: YEARS.map(String), values: SERIES.inflation.values, unit: "%", format: fmt2 })}</div>
      <p class="chart-note">Inflasi Desember, y-on-y. Sumber: ${SRC}.</p></div>
      <div class="panel"><div class="chart-wrap"><table class="data">
        <thead><tr><th>Bulan 2024</th><th class="num">Inflasi y-on-y (%)</th></tr></thead>
        <tbody>${MONTHLY_INFLATION_2024.map((m) => `<tr><td>${m.month}</td><td class="num">${fmt2(m.value)}</td></tr>`).join("")}</tbody>
      </table></div></div>
    </div>
  </section>
  <section class="block"><div class="panel"><h3>Apa itu IHK?</h3>
    <p>Indeks Harga Konsumen (IHK) mengukur perubahan harga sekeranjang barang dan jasa yang dikonsumsi rumah tangga di 90 kota. Inflasi y-on-y membandingkan IHK bulan berjalan dengan bulan yang sama tahun sebelumnya.</p>
    <p>Pada 2024, inflasi yang rendah ditopang harga pangan yang mulai stabil setelah panen raya, serta harga energi yang terkendali. Kelompok makanan, minuman, dan tembakau tetap menjadi penyumbang terbesar andil inflasi.</p>
  </div></section>`;
}

// ---------- PROVINSI ----------
export function regionsView() {
  const islands = [...new Set(PROVINCES.map((p) => p.island))];
  const topGdp = [...PROVINCES].sort((a, b) => b.gdp - a.gdp).slice(0, 5)
    .map((p) => ({ label: p.name, value: p.gdp }));
  return `
  ${pageHead("Provinsi", "Lima belas provinsi pilihan — dari Jawa Barat yang terpadat hingga Papua Pegunungan dengan kemiskinan tertinggi. Gunakan filter pulau atau kotak cari untuk menemukan provinsi.")}
  <section class="block">
    <div class="panel">
      <div class="controls">
        <label for="islandFilter">Pulau:</label>
        <select id="islandFilter"><option value="">Semua pulau</option>${islands.map((i) => `<option value="${i}">${i}</option>`).join("")}</select>
        <label for="regionSearch">Cari provinsi:</label>
        <input type="search" id="regionSearch" placeholder="mis. Bali" autocomplete="off">
      </div>
      <div class="chart-wrap"><table class="data" id="regionTable">
        <thead><tr><th>Provinsi</th><th>Pulau</th><th class="num">Penduduk 2024 (jt)</th><th class="num">PDRB 2024 (Rp T)</th><th class="num">Miskin Sep 2024 (%)</th><th class="num">TPT Agu 2024 (%)</th></tr></thead>
        <tbody></tbody>
      </table></div>
      <p class="chart-note" id="regionCount"></p>
      <p class="chart-note">Penduduk: proyeksi BPS 2024. PDRB: atas dasar harga berlaku, BPS 2024. Kemiskinan: Susenas September 2024. TPT: Sakernas Agustus 2024.</p>
    </div>
  </section>
  <section class="block"><h2>PDRB terbesar 2024</h2>
    <div class="panel"><div class="chart-wrap">${horizontalBarChart({ rows: topGdp, height: 250, unit: " Rp T", format: (v) => v.toLocaleString("id-ID") })}</div>
    <p class="chart-note">PDRB atas dasar harga berlaku, Rp triliun. DKI Jakarta, Jawa Timur, dan Jawa Barat menyumbang sekitar 44% PDB nasional. Sumber: ${SRC}.</p></div>
  </section>
  <section class="block"><h2>Ketimpangan antarwilayah</h2>
    <div class="panel"><p>Kemiskinan tertinggi ada di Papua Pegunungan (29,66%), Papua Tengah (27,6%), dan Papua Barat (21,09%) — jauh di atas rata-rata nasional 8,57%. Sebaliknya, Bali mencatat kemiskinan terendah (3,80%), diikuti Kalimantan Selatan (4,02%) dan DKI Jakarta (4,14%).</p>
    <p>PDRB per kapita pun timpang: DKI Jakarta dan Kalimantan Timur berada di puncak, sementara provinsi di timur masih tertinggal. Inilah alasan pemerataan pembangunan menjadi agenda utama statistik daerah.</p></div>
  </section>`;
}

// ---------- TENTANG ----------
export function aboutView() {
  return `
  ${pageHead("Tentang & Metodologi", "NusaData adalah situs statistik independen yang merangkum angka-angka pokok Indonesia agar mudah dibaca siapa pun — pelajar, jurnalis, pelaku usaha, dan warga yang sekadar ingin tahu.")}
  <section class="block"><div class="panel"><h3>Dari mana datanya?</h3>
    <p>Seluruh angka berasal dari publikasi Badan Pusat Statistik (BPS): Berita Resmi Statistik, publikasi Statistik Indonesia, Survei Sosial Ekonomi Nasional (Susenas), Survei Angkatan Kerja Nasional (Sakernas), dan Sensus Penduduk 2020. Setiap kartu, grafik, dan tabel mencantumkan sumber beserta tahunnya.</p>
    <p>NusaData bukan situs resmi BPS dan tidak berafiliasi dengan BPS. Bila ada selisih karena pembulatan atau revisi BPS, angka dalam publikasi BPS-lah yang berlaku.</p>
  </div></section>
  <section class="block"><div class="panel"><h3>Istilah yang dipakai</h3>
    <table class="data"><thead><tr><th>Istilah</th><th>Arti</th></tr></thead><tbody>
      <tr><td>PDB</td><td>Produk Domestik Bruto — nilai seluruh barang dan jasa akhir yang dihasilkan suatu wilayah dalam setahun.</td></tr>
      <tr><td>PDRB</td><td>Produk Domestik Regional Bruto — PDB di tingkat provinsi.</td></tr>
      <tr><td>IHK / inflasi</td><td>Indeks Harga Konsumen mengukur perubahan harga sekeranjang barang dan jasa; inflasi y-on-y membandingkannya dengan tahun sebelumnya.</td></tr>
      <tr><td>TPT</td><td>Tingkat Pengangguran Terbuka — penganggur dibagi angkatan kerja, dalam persen.</td></tr>
      <tr><td>TPAK</td><td>Tingkat Partisipasi Angkatan Kerja — angkatan kerja dibagi penduduk usia kerja, dalam persen.</td></tr>
      <tr><td>IPM</td><td>Indeks Pembangunan Manusia — gabungan kesehatan, pendidikan, dan standar hidup layak (0–100).</td></tr>
      <tr><td>Garis kemiskinan</td><td>Batas pengeluaran per kapita per bulan untuk memenuhi kebutuhan dasar minimum makanan dan non-makanan.</td></tr>
    </tbody></table>
  </div></section>
  <section class="block"><div class="panel"><h3>Catatan teknis</h3>
    <p>Situs ini statis dan berjalan luring: tidak ada permintaan jaringan, tidak ada pelacak, dan semua grafik digambar sendiri sebagai SVG dari data yang tersimpan di situs ini. Situs bekerja di peramban desktop maupun ponsel.</p>
    <p>Data terakhir diperbarui: November 2026, dari rilis BPS tahun 2024. Tahun acuan tiap angka tertulis di samping angkanya.</p>
  </div></section>`;
}

// ---------- Pengikatan kontrol tiap halaman ----------
export function bindView(route) {
  if (route === "population") {
    const sel = document.getElementById("popRange");
    const box = document.getElementById("popChart");
    if (sel && box) sel.addEventListener("change", () => {
      const s = yearSlice("population", Number(sel.value));
      box.innerHTML = barChart({ labels: s.labels, values: s.values, unit: " jt jiwa", format: fmt1 });
    });
  }
  if (route === "economy") {
    const buttons = document.querySelectorAll("[data-growth-range]");
    const box = document.getElementById("growthChart");
    buttons.forEach((btn) => btn.addEventListener("click", () => {
      buttons.forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
      const s = yearSlice("gdpGrowth", Number(btn.dataset.growthRange));
      if (box) box.innerHTML = barChart({ labels: s.labels, values: s.values, unit: "%", format: fmt2 });
    }));
  }
  if (route === "regions") {
    const islandSel = document.getElementById("islandFilter");
    const searchInput = document.getElementById("regionSearch");
    const tbody = document.querySelector("#regionTable tbody");
    const count = document.getElementById("regionCount");
    const render = () => {
      const island = islandSel ? islandSel.value : "";
      const q = searchInput ? searchInput.value.trim().toLowerCase() : "";
      const rows = PROVINCES.filter((p) => (!island || p.island === island) && (!q || p.name.toLowerCase().includes(q)));
      if (tbody) tbody.innerHTML = rows.map((p) => `<tr><td>${p.name}</td><td>${p.island}</td><td class="num">${fmt2(p.population)}</td><td class="num">${p.gdp.toLocaleString("id-ID")}</td><td class="num">${fmt2(p.poverty)}</td><td class="num">${fmt2(p.unemployment)}</td></tr>`).join("")
        || `<tr><td colspan="6">Tidak ada provinsi yang cocok dengan filter. Coba kata kunci lain.</td></tr>`;
      if (count) count.textContent = `Menampilkan ${rows.length} dari ${PROVINCES.length} provinsi dalam tabel ini.`;
    };
    if (islandSel) islandSel.addEventListener("change", render);
    if (searchInput) searchInput.addEventListener("input", render);
    render();
  }
}

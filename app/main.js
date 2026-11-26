// main.js — titik masuk situs: router hash, sorotan nav, menu ponsel, dan pencarian indikator.
import { INDICATORS } from "./data.js";
import { homeView, populationView, economyView, employmentView, pricesView, regionsView, aboutView, bindView } from "./views.js";

const app = document.getElementById("app");
const nav = document.getElementById("mainNav");
const menuToggle = document.getElementById("menuToggle");
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

const ROUTES = {
  "": { title: "Beranda", render: homeView },
  population: { title: "Penduduk", render: populationView },
  economy: { title: "Ekonomi", render: economyView },
  employment: { title: "Ketenagakerjaan", render: employmentView },
  prices: { title: "Harga & Inflasi", render: pricesView },
  regions: { title: "Provinsi", render: regionsView },
  about: { title: "Tentang & Metodologi", render: aboutView },
};

function currentRoute() {
  const hash = window.location.hash.replace(/^#\/?/, "").split("?")[0];
  return ROUTES[hash] ? hash : "";
}

function renderRoute() {
  const route = currentRoute();
  const page = ROUTES[route];
  app.innerHTML = page.render();
  document.title = route === "" ? "NusaData · Statistik Indonesia" : `NusaData · ${page.title}`;
  nav.querySelectorAll("a").forEach((a) => {
    a.classList.toggle("active", a.dataset.route === route);
  });
  nav.classList.remove("open");
  if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
  bindView(route);
  window.scrollTo(0, 0);
}

function runSearch(query) {
  const q = query.trim().toLowerCase();
  if (!q) {
    searchResults.hidden = true;
    searchResults.innerHTML = "";
    return;
  }
  const hits = INDICATORS.filter((ind) => ind.name.toLowerCase().includes(q));
  if (hits.length === 0) {
    searchResults.innerHTML = `<p>Tidak ada indikator yang cocok dengan “${query.trim()}”. Coba kata lain, mis. “inflasi”, “PDB”, atau “penduduk”.</p>`;
  } else {
    searchResults.innerHTML = `<p><strong>${hits.length} indikator ditemukan:</strong></p><ul>${hits.map((h) => `<li><a href="${h.route}">${h.name}</a> — <strong>${h.value}</strong> (${h.year}, BPS)</li>`).join("")}</ul>`;
  }
  searchResults.hidden = false;
}

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
}

if (searchForm) {
  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    runSearch(searchInput.value);
  });
  searchInput.addEventListener("input", () => runSearch(searchInput.value));
}

document.addEventListener("click", (event) => {
  if (!searchResults.hidden && !event.target.closest(".searchbox") && !event.target.closest(".search-results")) {
    searchResults.hidden = true;
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !searchResults.hidden) {
    searchResults.hidden = true;
    searchInput.blur();
  }
});

searchResults.addEventListener("click", (event) => {
  if (event.target.closest("a")) searchResults.hidden = true;
});

window.addEventListener("hashchange", renderRoute);
renderRoute();

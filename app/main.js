// main.js — perute hash dan titik masuk situs.
// Rute: #/ (beranda), #/penduduk, #/ekonomi, #/sosial, #/daerah, #/sumber.
// Setiap rute merender pandangannya lalu memasang grafik dan kontrolnya.

import { homeView, populationView, economyView, socialView, regionsView, sourcesView } from './views.js';

const ROUTES = {
  '': homeView,
  penduduk: populationView,
  ekonomi: economyView,
  sosial: socialView,
  daerah: regionsView,
  sumber: sourcesView,
};

const TITLES = {
  '': 'NusaStat — Statistik Indonesia',
  penduduk: 'Penduduk — NusaStat',
  ekonomi: 'Ekonomi — NusaStat',
  sosial: 'Kesehatan & Pendidikan — NusaStat',
  daerah: 'Provinsi — NusaStat',
  sumber: 'Sumber Data — NusaStat',
};

const app = document.getElementById('app');

function route() {
  const hash = location.hash.replace(/^#\/?/, '').split('?')[0];
  const view = ROUTES[hash] || homeView;
  const page = view();
  app.innerHTML = page.html;
  page.mount(app);
  document.title = TITLES[hash] || TITLES[''];
  document.querySelectorAll('.nav a').forEach((a) => {
    a.classList.toggle('current', a.getAttribute('href') === '#/' + hash);
  });
  window.scrollTo(0, 0);
  // Sinyal untuk pengambilan screenshot: halaman selesai dirender.
  window.__shotReady = true;
}

window.addEventListener('hashchange', () => {
  window.__shotReady = false;
  route();
});

route();

// ====== PENGATURAN (ganti sesuai kebutuhan) ======
const CONFIG = {
  brand: "ceBol'",
  whatsapp: "6281238189870", // format internasional tanpa + atau 0 di depan
  email: "cebol@gmail.com"
};

// 4 produk. Deskripsi dan ciri-ciri ditulis dari foto produk.
const products = [
  {
    id: "casual",
    name: "ceBol Casual",
    price: 20000,
    image: "cebol-casual.png",
    detailImage: "cebol-casual-detail.png", // foto yang muncul di popup
    alt: "Keychain ceBol' Casual: karakter berambut pink dengan kaos putih, celana navy, dan tas selempang kecil",
    tagline: "Santai, simpel, siap jalan.",
    desc: "ceBol versi sehari-hari: kaos putih oblong, celana navy yang longgar, dan sepatu abu-abu. Tas selempang kecil jadi aksen satu-satunya, jadi tampilannya tetap ringan dan gampang dipadu sama tas apa pun.",
    features: [
      "Rambut pink panjang",
      "Kaos putih lengan pendek",
      "Celana navy longgar dan sepatu abu-abu",
      "Tas selempang kecil"
    ]
  },
  {
    id: "sekolah",
    name: "ceBol Sekolah",
    price: 20000,
    image: "cebol-sekolah.png",
    detailImage: "cebol-sekolah-detail.png", // foto yang muncul di popup
    alt: "Keychain ceBol' Sekolah: karakter berambut pink dengan seragam putih, dasi biru, dan bawahan plisket biru",
    tagline: "Rapi dan siap masuk kelas.",
    desc: "ceBol dengan seragam sekolah lengkap: kemeja putih berbadge merah di saku, dasi biru, bawahan plisket biru, tas selempang kecil, dan sepatu hitam. Pas banget nempel di resleting tas sekolah atau tas kuliah buat nemenin dari pagi sampai bel pulang.",
    features: [
      "Rambut pink dengan poni samping",
      "Kemeja putih lengan pendek dengan badge di saku",
      "Dasi biru dan bawahan plisket biru",
      "Tas selempang kecil",
      "Sepatu hitam"
    ]
  },
  {
    id: "pkl",
    name: "ceBol PKL",
    price: 20000,
    image: "cebol-pkl.png",
    detailImage: "cebol-pkl-detail.png", // foto yang muncul di popup
    alt: "Keychain ceBol' PKL: karakter berambut pink dengan headset dan seragam kerja biru kehijauan",
    tagline: "Seragam kerja, headset terpasang.",
    desc: "ceBol versi anak PKL: seragam kerja warna biru kehijauan dengan list kuning di kerah dan lengan, lengkap dengan headset di kepala. Cocok buat nemenin tas pas magang atau hari-hari sibuk di tempat kerja.",
    features: [
      "Rambut pink dengan headset abu gelap",
      "Kemeja seragam biru kehijauan dengan list kuning dan logo di dada",
      "Kantong dada dan sabuk hitam",
      "Celana senada dan sepatu hitam"
    ]
  },
  {
    id: "gaul",
    name: "ceBol Gaul",
    price: 20000,
    image: "cebol-gaul.png",
    detailImage: "cebol-gaul-detail.png", // foto yang muncul di popup
    alt: "Keychain ceBol' Gaul: karakter berambut ungu dengan topi rajut hijau, sweater merah, dan overall navy",
    tagline: "Paling nyentrik di antara semuanya.",
    desc: "ceBol versi paling berani gaya: topi rajut hijau dengan pin kecil dan hiasan bintang kuning, sweater merah, overall navy, dan sepatu putih. Rambutnya ungu, jadi cuma yang satu ini yang beda sendiri dari ceBol lainnya.",
    features: [
      "Rambut ungu (satu-satunya di antara empat varian)",
      "Topi rajut hijau dengan pin senyum, pin hati pink, dan gantungan bintang kuning",
      "Sweater merah di balik overall navy",
      "Makhluk pink kecil yang mengintip dari kantong overall",
      "Plester kecil di jari dan sepatu putih"
    ]
  }
];

// ====== HELPER ======
const $ = (id) => document.getElementById(id);

const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0
});

const waLink = (text) =>
  `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;

const byId = Object.fromEntries(products.map((p) => [p.id, p]));

// ====== KATALOG ======
function cardHTML(p) {
  return `
    <button class="card" type="button" data-id="${p.id}" aria-haspopup="dialog">
      <span class="card-media"><img src="${p.image}" alt="" loading="lazy"></span>
      <span class="card-body">
        <span class="card-name">${p.name}</span>
        <span class="price">${rupiah.format(p.price)}</span>
      </span>
    </button>`;
}

const grid = $("product-grid");
grid.innerHTML = products.map(cardHTML).join("");

// ====== POPUP DETAIL PRODUK ======
const dialog = $("product-dialog");

function openProduct(id) {
  const p = byId[id];
  if (!p) return;
  $("modal-img").src = p.detailImage || p.image;
  $("modal-img").alt = p.alt;
  $("modal-title").textContent = p.name;
  $("modal-tagline").textContent = p.tagline;
  $("modal-price").textContent = rupiah.format(p.price);
  $("modal-desc").textContent = p.desc;
  $("modal-features").innerHTML = p.features.map((f) => `<li>${f}</li>`).join("");
  $("modal-order").href = waLink(`Halo, aku mau pesan ${p.name}.`);
  document.documentElement.classList.add("modal-open");
  dialog.showModal();
  dialog.scrollTop = 0;
}

grid.addEventListener("click", (e) => {
  const card = e.target.closest(".card");
  if (card) openProduct(card.dataset.id);
});
$("modal-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) dialog.close(); // klik area gelap di luar kotak
});
dialog.addEventListener("close", () =>
  document.documentElement.classList.remove("modal-open")
);

// ====== KONTAK ======
const waDefault = waLink(`Halo ${CONFIG.brand}, aku mau tanya produk.`);
document.querySelectorAll("[data-wa]").forEach((el) => (el.href = waDefault));
document.querySelectorAll("[data-wa-text]").forEach((el) => {
  el.textContent = "WhatsApp: +" + CONFIG.whatsapp;
});
document.querySelectorAll("[data-email]").forEach((el) => {
  el.href = "mailto:" + CONFIG.email;
  el.textContent = "Email: " + CONFIG.email;
});
$("year").textContent = new Date().getFullYear();

// ====== NAVBAR ======
const header = $("top");
const toggle = $("nav-toggle");
function setMenu(open) {
  header.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
}
toggle.addEventListener("click", () => setMenu(!header.classList.contains("open")));
document.querySelectorAll("#main-nav a").forEach((a) =>
  a.addEventListener("click", () => setMenu(false))
);

// Navbar makin pekat setelah halaman di-scroll
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 24);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

"use strict";

// Ganti nomor berikut dengan nomor WhatsApp toko dalam format internasional tanpa tanda + atau spasi.
const WHATSAPP_NUMBER = "6282260374153";

const products = [
  {
    id: 1,
    name: "Lemari Pakaian 2 Pintu",
    category: "Lemari",
    price: 1500000,
    image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=900&q=82",
    description: "Lemari praktis dengan ruang penyimpanan yang tertata untuk kebutuhan kamar Anda.",
    material: "Kayu olahan berkualitas",
    size: "Informasi ukuran tersedia melalui admin",
    color: "Pilihan warna dapat ditanyakan"
  },
  {
    id: 2,
    name: "Lemari Pakaian 3 Pintu",
    category: "Lemari",
    price: 2200000,
    image: "https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=900&q=82",
    description: "Kapasitas lebih luas dengan desain sederhana yang mudah dipadukan dengan interior kamar.",
    material: "Kayu olahan berkualitas",
    size: "Informasi ukuran tersedia melalui admin",
    color: "Pilihan warna dapat ditanyakan"
  },
  {
    id: 3,
    name: "Meja Makan Minimalis",
    category: "Meja",
    price: 1800000,
    image: "https://images.unsplash.com/photo-1617802690992-15d93263d3a9?auto=format&fit=crop&w=900&q=82",
    description: "Meja makan bergaya minimalis untuk momen berkumpul yang nyaman bersama keluarga.",
    material: "Kayu dan material pilihan",
    size: "Informasi ukuran tersedia melalui admin",
    color: "Pilihan warna dapat ditanyakan",
    featured: true
  },
  {
    id: 4,
    name: "Kursi Tamu Minimalis",
    category: "Kursi",
    price: 2500000,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=82",
    description: "Set tempat duduk bernuansa hangat untuk menyambut tamu dan bersantai di ruang keluarga.",
    material: "Rangka kayu dan upholstery",
    size: "Informasi ukuran tersedia melalui admin",
    color: "Pilihan warna dapat ditanyakan",
    featured: true
  },
  {
    id: 5,
    name: "Tempat Tidur Minimalis",
    category: "Tempat Tidur",
    price: 2000000,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=82",
    description: "Tempat tidur dengan tampilan bersih dan sederhana untuk suasana istirahat yang menenangkan.",
    material: "Kayu olahan berkualitas",
    size: "Informasi ukuran tersedia melalui admin",
    color: "Pilihan warna dapat ditanyakan",
    featured: true
  },
  {
    id: 6,
    name: "Meja Belajar",
    category: "Meja",
    price: 750000,
    image: "https://images.unsplash.com/photo-1499933374294-4584851497cc?auto=format&fit=crop&w=900&q=82",
    description: "Meja ringkas untuk mendukung kegiatan belajar atau bekerja dengan lebih nyaman.",
    material: "Kayu olahan berkualitas",
    size: "Informasi ukuran tersedia melalui admin",
    color: "Pilihan warna dapat ditanyakan"
  },
  {
    id: 7,
    name: "Rak TV Minimalis",
    category: "Rak dan Bufet",
    price: 950000,
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=82",
    description: "Rak TV dengan desain minimalis untuk menjaga ruang keluarga tetap rapi dan nyaman.",
    material: "Kayu olahan berkualitas",
    size: "Informasi ukuran tersedia melalui admin",
    color: "Pilihan warna dapat ditanyakan"
  },
  {
    id: 8,
    name: "Bufet Ruang Tamu",
    category: "Rak dan Bufet",
    price: 1700000,
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=82",
    description: "Bufet serbaguna sebagai aksen dekoratif sekaligus ruang penyimpanan tambahan.",
    material: "Kayu olahan berkualitas",
    size: "Informasi ukuran tersedia melalui admin",
    color: "Pilihan warna dapat ditanyakan"
  },
  {
    id: 9,
    name: "Buffet TV",
    category: "Rak dan Bufet",
    price: 1700000,
    image: "assets/buffet-tv.png",
    description: "Buffet TV elegan dengan desain modern, ruang penyimpanan luas, dan sentuhan warna kayu serta gold.",
    material: "Kayu olahan dan aksen gold",
    size: "Informasi ukuran tersedia melalui admin",
    color: "Putih, abu-abu, dan aksen gold",
    featured: true
  }
];

const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0
});

const productGrid = document.querySelector("#product-grid");
const featuredGrid = document.querySelector("#featured-grid");
const searchInput = document.querySelector("#product-search");
const categoryFilter = document.querySelector("#category-filter");
const priceSort = document.querySelector("#price-sort");
const resultsCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
const productDialog = document.querySelector("#product-dialog");
const dialogContent = document.querySelector("#dialog-content");
const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

function whatsappUrl(message) {
  if (!/^\d{10,15}$/.test(WHATSAPP_NUMBER)) return "#";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function adminMessage() {
  return "Halo Admin Mebel Berkah Mandiri, saya ingin bertanya mengenai produk furniture.";
}

function productMessage(product) {
  return `Halo Admin Mebel Berkah Mandiri, saya tertarik dengan produk ${product.name} dengan harga ${rupiah.format(product.price)}. Apakah produk ini masih tersedia?`;
}

function productCard(product) {
  return `
    <article class="product-card">
      <div class="product-image-wrap">
        <img class="product-image" src="${product.image}" alt="${product.name}" loading="lazy">
        <span class="product-tag">${product.category}</span>
      </div>
      <div class="product-info">
        <p class="product-category">${product.category}</p>
        <h3 class="product-title">${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <p class="product-price">${rupiah.format(product.price)}</p>
        <div class="product-actions">
          <button class="button button-light" type="button" data-details="${product.id}">Lihat Detail</button>
          <a class="button button-dark" href="${whatsappUrl(productMessage(product))}" target="_blank" rel="noopener noreferrer">Pesan Sekarang</a>
        </div>
      </div>
    </article>
  `;
}

function featuredCard(product) {
  return `
    <article class="featured-card">
      <div class="featured-image-wrap"><img src="${product.image}" alt="${product.name}" loading="lazy"></div>
      <div class="featured-info">
        <p class="product-category">${product.category}</p>
        <h3>${product.name}</h3>
        <p class="featured-price">${rupiah.format(product.price)}</p>
        <div class="featured-actions">
          <button class="button button-light" type="button" data-details="${product.id}">Lihat Detail</button>
          <a class="button button-dark" href="${whatsappUrl(productMessage(product))}" target="_blank" rel="noopener noreferrer">Pesan Sekarang</a>
        </div>
      </div>
    </article>
  `;
}

function getVisibleProducts() {
  const query = searchInput.value.trim().toLocaleLowerCase("id-ID");
  const category = categoryFilter.value;
  const sort = priceSort.value;
  const visible = products.filter((product) => {
    const matchesName = product.name.toLocaleLowerCase("id-ID").includes(query);
    const matchesCategory = category === "all" || product.category === category;
    return matchesName && matchesCategory;
  });

  if (sort === "low-high") visible.sort((a, b) => a.price - b.price);
  if (sort === "high-low") visible.sort((a, b) => b.price - a.price);
  return visible;
}

function renderProducts() {
  const visible = getVisibleProducts();
  productGrid.innerHTML = visible.map(productCard).join("");
  resultsCount.textContent = `Menampilkan ${visible.length} dari ${products.length} produk`;
  emptyState.hidden = visible.length > 0;
  productGrid.hidden = visible.length === 0;
}

featuredGrid.innerHTML = products.filter((product) => product.featured).map(featuredCard).join("");

function showProductDetails(productId) {
  const product = products.find((item) => item.id === Number(productId));
  if (!product) return;

  dialogContent.innerHTML = `
    <div class="dialog-layout">
      <img class="dialog-image" src="${product.image}" alt="${product.name}">
      <div class="dialog-info">
        <p class="product-category">${product.category}</p>
        <h2 id="dialog-title">${product.name}</h2>
        <p class="dialog-price">${rupiah.format(product.price)}</p>
        <p class="dialog-description">${product.description}</p>
        <dl class="dialog-specs">
          <div><dt>Material</dt><dd>${product.material}</dd></div>
          <div><dt>Ukuran</dt><dd>${product.size}</dd></div>
          <div><dt>Warna</dt><dd>${product.color}</dd></div>
        </dl>
        <a class="button button-dark" href="${whatsappUrl(productMessage(product))}" target="_blank" rel="noopener noreferrer">Pesan via WhatsApp <span aria-hidden="true">↗</span></a>
      </div>
    </div>
  `;
  productDialog.showModal();
  document.body.classList.add("dialog-open");
}

function resetFilters() {
  searchInput.value = "";
  categoryFilter.value = "all";
  priceSort.value = "default";
  renderProducts();
}

searchInput.addEventListener("input", renderProducts);
categoryFilter.addEventListener("change", renderProducts);
priceSort.addEventListener("change", renderProducts);
document.querySelector("#reset-filters").addEventListener("click", resetFilters);
document.querySelector("#empty-reset").addEventListener("click", resetFilters);

document.addEventListener("click", (event) => {
  const detailsButton = event.target.closest("[data-details]");
  if (detailsButton) showProductDetails(detailsButton.dataset.details);
});

document.querySelector(".dialog-close").addEventListener("click", () => productDialog.close());
productDialog.addEventListener("click", (event) => {
  if (event.target === productDialog) productDialog.close();
});
productDialog.addEventListener("close", () => document.body.classList.remove("dialog-open"));

document.querySelectorAll("[data-chat-admin]").forEach((link) => {
  link.href = whatsappUrl(adminMessage());
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});
document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href="#"]');
  if (link && (link.matches("[data-chat-admin]") || link.closest(".product-actions, .featured-actions, .dialog-info"))) {
    event.preventDefault();
    window.alert("Nomor WhatsApp belum dikonfigurasi. Ganti WHATSAPP_NUMBER di script.js dengan nomor admin aktif (format internasional tanpa tanda + atau spasi).");
  }
});
document.querySelector("#current-year").textContent = new Date().getFullYear();

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Buka menu navigasi" : "Tutup menu navigasi");
  primaryNav.classList.toggle("is-open", !isExpanded);
});

primaryNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Buka menu navigasi");
    primaryNav.classList.remove("is-open");
  });
});

document.querySelector("#contact-phone").textContent = WHATSAPP_NUMBER.includes("X")
  ? "Nomor admin akan ditampilkan setelah konfigurasi"
  : `+${WHATSAPP_NUMBER}`;

renderProducts();

const CONFIG = {
  waNumber: "6281902062175",
  waMessage: `Halo COKUY! Saya mau pesan Nasi Cokot 😊

Menu:
Jumlah:
Alamat kirim:
`,
  alamat: "Jl. KSR Dadi Kusmayadi No.17, Tengah, Kec. Cibinong, Kabupaten Bogor, Jawa Barat 16914.",
  instagram: "@nasicokuy_",
  mapsLink: "https://maps.app.goo.gl/9XUEmzdWcHJzxbzG7://www.google.com/maps?q=Jl.%20KSR%20Dadi%20Kusmayadi%20No.17%2C%20Tengah%2C%20Kec.%20Cibinong%2C%20Kabupaten%20Bogor%2C%20Jawa%20Barat%2016914",
  mapsEmbed: "https://maps.app.goo.gl/Nr7ZWof8xG8TGDDW6"
};

// link WA
const waLink = `https://wa.me/${CONFIG.waNumber}?text=${encodeURIComponent(CONFIG.waMessage)}`;

// set tombol WA
document.getElementById("btnOrder").href = waLink;
document.getElementById("btnOrder2").href = waLink;

// tombol WA floating
document.getElementById("waFloatBtn").addEventListener("click", () => {
  window.open(waLink, "_blank", "noopener");
});

// isi alamat & kontak
document.getElementById("alamatText").textContent = CONFIG.alamat;
document.getElementById("igText").textContent = CONFIG.instagram;

// tampilkan nomor WA versi rapi
const waPretty = CONFIG.waNumber
  .replace(/^62/, "+62 ")
  .replace(/(\d{3})(\d{4})(\d+)/, "$1-$2-$3");

document.getElementById("waText").textContent = waPretty;

// maps
document.getElementById("btnMaps").href = CONFIG.mapsLink;
document.getElementById("mapsEmbed").src = CONFIG.mapsEmbed;

// year
document.getElementById("year").textContent = new Date().getFullYear();

// logo fallback
const logoImg = document.getElementById("logoImg");
const logoFallback = document.getElementById("logoFallback");

logoImg.addEventListener("load", () => {
  logoImg.style.display = "block";
  logoFallback.style.display = "none";
});
logoImg.addEventListener("error", () => {
  logoImg.style.display = "none";
  logoFallback.style.display = "block";
});

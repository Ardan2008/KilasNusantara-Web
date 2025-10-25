// Tahun otomatis
document.querySelector("#year").textContent = new Date().getFullYear();

// Burger menu responsive
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");
navToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

// Efek Fade-In animasi berita
const cards = document.querySelectorAll("[data-fade]");
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.3 });
cards.forEach((card) => observer.observe(card));

// Fullscreen loading saat klik tombol Baca Selengkapnya
const btnReadMore = document.querySelectorAll(".btn");
btnReadMore.forEach(btn => {
  btn.addEventListener("click", (e) => {
    e.preventDefault(); // cegah redirect langsung
    const overlay = document.getElementById("loadingOverlay");
    overlay.classList.add("active");

    const href = btn.getAttribute("href");
    setTimeout(() => {
      window.location.href = href;
    }, 1500); // 1.5 detik simulasi loading
  });
});

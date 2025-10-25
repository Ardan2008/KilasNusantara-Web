// Tahun otomatis
document.querySelector("#year").textContent = new Date().getFullYear();

// Burger menu
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");
navToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

// Tombol kembali dengan loading full-screen
const backBtn = document.getElementById("backHome");
const loadingOverlay = document.getElementById("loadingOverlay");

backBtn.addEventListener("click", (e) => {
  e.preventDefault(); // cegah navigasi langsung
  loadingOverlay.classList.add("active");
  setTimeout(() => {
    window.location.href = "index.html";
  }, 1200); // durasi loading 1.2 detik
});

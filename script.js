const el = document.getElementById("tanggal");

if (el) {
  el.textContent = new Date().toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// hamburger menu
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");
const navProfile = document.querySelector(".nav-profile")

if (hamburger && navLinks && navProfile) {
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    navProfile.classList.toggle("open");
  });

   navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navProfile.classList.remove('open');
    });
  });
}
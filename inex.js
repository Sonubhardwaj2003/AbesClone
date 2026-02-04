
const toggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const overlay = document.querySelector(".overlay");

toggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
    overlay.classList.toggle("show");
});

overlay.addEventListener("click", () => {
    navLinks.classList.remove("show");
    overlay.classList.remove("show");
});

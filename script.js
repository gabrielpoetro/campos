document.addEventListener("DOMContentLoaded", function () {
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector("nav ul");

  toggle.addEventListener("click", function () {
    menu.classList.toggle("active");
  });

  ScrollReveal().reveal("section", {
    origin: "bottom",
    distance: "50px",
    duration: 800,
    reset: false,
    interval: 100
  });
});

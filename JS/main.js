// Back to Top Button Script://
document.addEventListener("DOMContentLoaded", () => {
  const backtotop = document.querySelector(".back-to-top");

  if (backtotop) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 100) {
        backtotop.classList.add("active");
      } else {
        backtotop.classList.remove("active");
      }
    });

    backtotop.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }
});
// Navbar Background on Scroll//
document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.querySelector(".my-nav");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 100) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });
});
// Typed.js initialization
document.addEventListener("DOMContentLoaded", function () {
  new Typed(".typed", {
    strings: ["Designer", "Developer", "Freelancer", "Photographer"],
    typeSpeed: 100,
    backSpeed: 50,
    backDelay: 2000,
    loop: true,
  });
});
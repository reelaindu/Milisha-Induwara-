document.addEventListener("DOMContentLoaded", () => {
  if (typeof Typed !== "undefined") {
    new Typed(".text-animation span", {
      strings: ["UI Designer", "Web Developer", "Forex Trader", "Chart Analyzer"],
      typeSpeed: 80,
      backSpeed: 55,
      backDelay: 1200,
      loop: true,
    });
  }

  const menuIcon = document.querySelector("#menu-icon");
  const navbar = document.querySelector(".navbar");
  const navLinks = document.querySelectorAll(".navbar a");
  const sections = document.querySelectorAll("main section[id]");

  menuIcon?.addEventListener("click", () => {
    navbar?.classList.toggle("active");
    menuIcon.querySelector("i")?.classList.toggle("bx-x");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navbar?.classList.remove("active");
      menuIcon?.querySelector("i")?.classList.remove("bx-x");
    });
  });

  function highlightActiveSection() {
    const scrollPosition = window.scrollY + 140;
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.id;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach((link) => link.classList.remove("active"));
        document.querySelector(`.navbar a[href="#${sectionId}"]`)?.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", highlightActiveSection);
  highlightActiveSection();

  const revealElements = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  revealElements.forEach((el) => observer.observe(el));

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});

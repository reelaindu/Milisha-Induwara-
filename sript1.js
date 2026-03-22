document.addEventListener("DOMContentLoaded", () => {
  const typedTarget = document.querySelector(".text");
  if (typedTarget && typeof Typed !== "undefined") {
    new Typed(".text", {
      strings: ["Trader", "Analyzer", "Web Developer", "Brand Builder"],
      typeSpeed: 90,
      backSpeed: 55,
      backDelay: 1200,
      loop: true,
    });
  }

  const menuToggle = document.getElementById("menu-toggle");
  const navbar = document.getElementById("navbar");
  if (menuToggle && navbar) {
    menuToggle.addEventListener("click", () => {
      navbar.classList.toggle("open");
      menuToggle.querySelector("i")?.classList.toggle("bx-x");
    });

    navbar.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navbar.classList.remove("open");
        menuToggle.querySelector("i")?.classList.remove("bx-x");
      });
    });
  }

  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".navbar a");

  const setActiveLink = () => {
    const scrollY = window.pageYOffset + 140;
    sections.forEach((section) => {
      const height = section.offsetHeight;
      const top = section.offsetTop;
      const id = section.getAttribute("id");
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach((link) => link.classList.remove("active"));
        document.querySelector(`.navbar a[href="#${id}"]`)?.classList.add("active");
      }
    });
  };

  window.addEventListener("scroll", setActiveLink);
  setActiveLink();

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

  document.querySelectorAll(".circle").forEach((circle) => {
    const percent = Number(circle.dataset.percent || 0);
    circle.style.setProperty("--percent", percent);
  });

  const cursorGlow = document.querySelector(".cursor-glow");
  if (cursorGlow && window.matchMedia("(pointer:fine)").matches) {
    cursorGlow.style.opacity = "1";
    window.addEventListener("mousemove", (event) => {
      cursorGlow.style.left = `${event.clientX}px`;
      cursorGlow.style.top = `${event.clientY}px`;
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});

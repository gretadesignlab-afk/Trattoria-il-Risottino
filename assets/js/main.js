
/* =========================================
   TRATTORIA IL RISOTTINO
   Main JavaScript
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {

  // MOBILE NAVIGATION

  const menuToggle = document.getElementById("menu-toggle");
  const mainNav = document.getElementById("main-nav");

  if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", function () {

      const isOpen = mainNav.classList.toggle("open");

      menuToggle.classList.toggle("open", isOpen);
      menuToggle.setAttribute("aria-expanded", isOpen);

    });

    // Chiude il menu dopo aver selezionato una pagina

    mainNav.querySelectorAll("a").forEach(function (link) {

      link.addEventListener("click", function () {
        mainNav.classList.remove("open");
        menuToggle.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });

    });

  }


  // HEADER ON SCROLL

  const header = document.getElementById("site-header");

  function updateHeader() {

    if (!header) return;

    if (window.scrollY > 60) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

  }

  window.addEventListener("scroll", updateHeader, {
    passive: true
  });

  updateHeader();


  // CURRENT YEAR

  const yearElement = document.getElementById("current-year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }


  // SCROLL REVEAL ANIMATIONS

  const revealElements = document.querySelectorAll(
    ".intro, .kitchen-section, .menu-preview, .territory-section, .reviews-section, .events-section, .memories-section, .contact-banner"
  );

  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(function (entries) {

      entries.forEach(function (entry) {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");
          observer.unobserve(entry.target);

        }

      });

    }, {
      threshold: 0.12
    });

    revealElements.forEach(function (element) {

      element.classList.add("reveal");
      observer.observe(element);

    });

  }

});


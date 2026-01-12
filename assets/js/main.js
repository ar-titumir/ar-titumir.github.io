// Main JavaScript file
document.addEventListener('DOMContentLoaded', () => {
    console.log("Portfolio loaded successfully.");
});


/* =========================
   DARK MODE TOGGLE (Tailwind-like)
========================= */
(function () {
  const root = document.documentElement;
  const toggleBtn = document.getElementById("themeToggle");

  // Load saved theme
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme) {
    root.setAttribute("data-theme", savedTheme);
    if (toggleBtn) toggleBtn.textContent = savedTheme === "dark" ? "☀️" : "🌙";
  }

  if (!toggleBtn) return;

  toggleBtn.addEventListener("click", () => {
    const isDark = root.getAttribute("data-theme") === "dark";
    const newTheme = isDark ? "light" : "dark";

    root.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
    toggleBtn.textContent = newTheme === "dark" ? "☀️" : "🌙";
  });
})();

/* =========================
   SCROLL-TRIGGER ANIMATIONS
   (IntersectionObserver)
========================= */
(function () {
  const reveals = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    reveals.forEach(el => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: "0px 0px -50px 0px"
    }
  );

  reveals.forEach(el => observer.observe(el));
})();

/* =========================
   SMOOTH HOVER INTENT (CARD FOCUS)
========================= */
(function () {
  const cards = document.querySelectorAll(".card");

  cards.forEach(card => {
    card.addEventListener("mouseenter", () => {
      card.classList.add("hover-glow");
    });

    card.addEventListener("mouseleave", () => {
      card.classList.remove("hover-glow");
    });
  });
})();

/* =========================
   DEBUG (SAFE TO REMOVE)
========================= */
console.log("✨ Dark mode & animations initialized");

/* =========================
   MOBILE MENU TOGGLE
========================= */
(function () {
  const menuBtn = document.getElementById("menuToggle");
  const menu = document.getElementById("mobileMenu");

  if (!menuBtn || !menu) return;

  menuBtn.addEventListener("click", () => {
    menu.classList.toggle("open");
  });
})();

/* =========================
   SCROLL PROGRESS BAR
========================= */
(function () {
  const bar = document.querySelector(".scroll-progress");
  if (!bar) return;

  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    bar.style.width = `${progress}%`;
  });
})();

/* =========================
   PAGE TRANSITION CLASS
========================= */
(function () {
  document.body.classList.add("page");
})();



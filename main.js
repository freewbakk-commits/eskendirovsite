/**
 * Portfolio interactivity
 * - Theme toggle
 * - Mobile menu
 * - Work filters / search
 * - Tabs
 * - Lightbox
 */

(function () {
  "use strict";

  const THEME_KEY = "portfolio_theme";

  /* ---------- Theme ---------- */
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    const theme = saved || "light";
    document.documentElement.setAttribute("data-theme", theme);
    updateThemeIcon(theme);

    const btn = document.getElementById("themeToggle");
    if (btn) {
      btn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") || "light";
        const next = current === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem(THEME_KEY, next);
        updateThemeIcon(next);
      });
    }
  }

  function updateThemeIcon(theme) {
    const btn = document.getElementById("themeToggle");
    if (btn) btn.textContent = theme === "dark" ? "☀️" : "🌙";
  }

  /* ---------- Mobile menu ---------- */
  function initMenu() {
    const toggle = document.getElementById("menuToggle");
    const nav = document.getElementById("mainNav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => nav.classList.toggle("open"));
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => nav.classList.remove("open"));
    });
    document.addEventListener("click", (e) => {
      if (!nav.contains(e.target) && !toggle.contains(e.target)) {
        nav.classList.remove("open");
      }
    });
  }

  /* ---------- Active nav link ---------- */
  function setActiveNav() {
    const path = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav a").forEach((a) => {
      const href = a.getAttribute("href");
      if (href === path || (path === "" && href === "index.html")) {
        a.classList.add("active");
      }
    });
  }

  /* ---------- Filters & search (works page) ---------- */
  function initFilters() {
    const buttons = document.querySelectorAll(".filter-btn");
    const cards = document.querySelectorAll("[data-category]");
    const search = document.getElementById("workSearch");
    if (!buttons.length && !search) return;

    let activeCategory = "all";
    let query = "";

    function apply() {
      cards.forEach((card) => {
        const cat = card.getAttribute("data-category") || "";
        const text = card.textContent.toLowerCase();
        const matchCat = activeCategory === "all" || cat === activeCategory;
        const matchQuery = !query || text.includes(query);
        card.classList.toggle("hidden", !(matchCat && matchQuery));
      });
      const empty = document.getElementById("filterEmpty");
      if (empty) {
        const visible = [...cards].some((c) => !c.classList.contains("hidden"));
        empty.classList.toggle("hidden", visible);
      }
    }

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeCategory = btn.dataset.filter || "all";
        apply();
      });
    });

    if (search) {
      search.addEventListener("input", () => {
        query = search.value.trim().toLowerCase();
        apply();
      });
    }
  }

  /* ---------- Tabs ---------- */
  function initTabs() {
    document.querySelectorAll("[data-tabs]").forEach((root) => {
      const buttons = root.querySelectorAll(".tab-btn");
      const panels = root.querySelectorAll(".tab-panel");
      buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.tab;
          buttons.forEach((b) => b.classList.remove("active"));
          panels.forEach((p) => p.classList.remove("active"));
          btn.classList.add("active");
          const panel = root.querySelector(`#${id}`);
          if (panel) panel.classList.add("active");
        });
      });
    });
  }

  /* ---------- Lightbox ---------- */
  function initLightbox() {
    if (!document.querySelector(".gallery-img")) return;

    const lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.innerHTML = `
      <button class="lightbox-close" type="button" aria-label="Закрыть">&times;</button>
      <img src="" alt="">
    `;
    document.body.appendChild(lightbox);

    const lbImg = lightbox.querySelector("img");
    const closeBtn = lightbox.querySelector(".lightbox-close");

    function close() {
      lightbox.classList.remove("open");
    }

    document.addEventListener("click", (e) => {
      if (e.target.matches(".gallery-img")) {
        lbImg.src = e.target.src;
        lbImg.alt = e.target.alt || "";
        lightbox.classList.add("open");
      }
    });

    lightbox.addEventListener("click", (e) => {
      if (e.target !== lbImg) close();
    });

    closeBtn.addEventListener("click", close);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox.classList.contains("open")) {
        close();
      }
    });
  }

  /* ---------- Init ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initMenu();
    setActiveNav();
    initFilters();
    initTabs();
    initLightbox();
  });
})();

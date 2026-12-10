/* Site enhancements: reading progress, scroll reveal, back-to-top,
   theme-toggle a11y sync, and publication search/filter.
   Progressive enhancement only — the page is fully readable without this file. */
(function () {
  "use strict";
  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* --- Reading progress bar --- */
  var bar = document.getElementById("scroll-progress-bar");
  if (bar && !prefersReduced) {
    var ticking = false;
    var updateProgress = function () {
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var pct = max > 0 ? (window.scrollY / max) * 100 : 0;
      bar.style.width = pct.toFixed(2) + "%";
      ticking = false;
    };
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(updateProgress); }
    }, { passive: true });
    updateProgress();
  }

  /* --- Scroll reveal for major blocks --- */
  if (!prefersReduced && "IntersectionObserver" in window) {
    var targets = document.querySelectorAll(
      ".page__content h2, .archive__item, .card, .pub-category-title, .cv-section, .timeline__item, .hero, .spotlight"
    );
    if (targets.length) {
      targets.forEach(function (el) { el.classList.add("reveal"); });
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
      targets.forEach(function (el) { io.observe(el); });
    }
  }

  /* --- Back to top --- */
  var topBtn = document.getElementById("back-to-top");
  if (topBtn) {
    topBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
    });
  }

  /* --- Theme toggle: keep icon + aria-label in sync with <html data-theme> ---
     The click handler itself lives in main.min.js (template); we only observe. */
  var syncThemeBtn = function () {
    var btn = document.querySelector(".theme-toggle-btn");
    var icon = document.getElementById("theme-icon");
    if (!btn) return;
    var dark = document.documentElement.getAttribute("data-theme") === "dark";
    btn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    btn.setAttribute("aria-pressed", dark ? "true" : "false");
    if (icon) {
      icon.className = "fa-solid " + (dark ? "fa-moon" : "fa-sun");
    }
  };
  syncThemeBtn();
  new MutationObserver(syncThemeBtn).observe(document.documentElement, {
    attributes: true, attributeFilter: ["data-theme"]
  });

  /* --- Author "Connect" button aria state --- */
  var followBtn = document.querySelector(".author__urls-wrapper .btn");
  if (followBtn) {
    followBtn.addEventListener("click", function () {
      var open = followBtn.getAttribute("aria-expanded") === "true";
      followBtn.setAttribute("aria-expanded", open ? "false" : "true");
    });
  }

  /* --- Publication search + category filter (progressive; data attributes set in Liquid) --- */
  var searchInput = document.getElementById("pub-search-input");
  var chips = document.querySelectorAll("[data-pub-filter]");
  var items = document.querySelectorAll("[data-pub-item]");
  var countEl = document.getElementById("pub-count");
  var emptyEl = document.getElementById("pub-empty");
  if (items.length && (searchInput || chips.length)) {
    var activeCategory = "all";
    var applyFilter = function () {
      var q = searchInput ? searchInput.value.trim().toLowerCase() : "";
      var visible = 0;
      items.forEach(function (item) {
        var matchesCategory = activeCategory === "all" || item.getAttribute("data-pub-category") === activeCategory;
        var matchesQuery = !q || item.getAttribute("data-pub-search").toLowerCase().indexOf(q) !== -1;
        var show = matchesCategory && matchesQuery;
        item.setAttribute("data-pub-hidden", show ? "false" : "true");
        if (show) visible++;
      });
      /* Hide category headings whose section has no visible items */
      document.querySelectorAll("[data-pub-heading]").forEach(function (heading) {
        var cat = heading.getAttribute("data-pub-heading");
        var anyVisible = false;
        items.forEach(function (item) {
          if (item.getAttribute("data-pub-category") === cat && item.getAttribute("data-pub-hidden") !== "true") anyVisible = true;
        });
        heading.style.display = anyVisible ? "" : "none";
      });
      if (countEl) {
        countEl.textContent = "Showing " + visible + " of " + items.length + " publications";
      }
      if (emptyEl) emptyEl.style.display = visible === 0 ? "block" : "none";
    };
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        chips.forEach(function (c) { c.setAttribute("aria-pressed", "false"); });
        chip.setAttribute("aria-pressed", "true");
        activeCategory = chip.getAttribute("data-pub-filter");
        applyFilter();
      });
    });
    if (searchInput) searchInput.addEventListener("input", applyFilter);
    applyFilter();
  }
})();

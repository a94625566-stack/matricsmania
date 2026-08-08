// MatricsMania — interactions
(function () {
  "use strict";

  /* Sticky header shadow */
  var header = document.getElementById("siteHeader");
  var goTop = document.getElementById("goTop");

  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle("scrolled", y > 10);
    goTop.classList.toggle("show", y > 500);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Mobile nav */
  var navToggle = document.getElementById("navToggle");
  var mainNav = document.getElementById("mainNav");
  navToggle.addEventListener("click", function () {
    var open = mainNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });
  mainNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      mainNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* Go to top */
  goTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* Current year */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* Count-up numbers */
  function animateCount(el) {
    var target = parseInt(el.getAttribute("data-count"), 10) || 0;
    var duration = 1800;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3); // ease-out cubic
      el.textContent = String(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* Observe reveals + counters */
  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in-view");
        entry.target.querySelectorAll(".count").forEach(function (c) {
          if (!c.dataset.done) {
            c.dataset.done = "1";
            animateCount(c);
          }
        });
        if (entry.target.classList.contains("count") && !entry.target.dataset.done) {
          entry.target.dataset.done = "1";
          animateCount(entry.target);
        }
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.18 }
  );

  document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  document.querySelectorAll(".count").forEach(function (el) { io.observe(el); });

  /* Active nav link on scroll (scroll-spy) */
  var sections = ["home", "features", "services", "solutions", "support"]
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-link"));

  var spy = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (l) {
          l.classList.toggle("active", l.getAttribute("href") === "#" + entry.target.id);
        });
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  sections.forEach(function (s) { spy.observe(s); });

  /* CTA form (demo) */
  var form = document.getElementById("ctaForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var btn = form.querySelector("button");
      var input = form.querySelector("input");
      if (!input.value) return;
      btn.textContent = "✓ We'll be in touch!";
      btn.style.pointerEvents = "none";
      setTimeout(function () {
        btn.innerHTML = 'Get Free Audit <svg viewBox="0 0 24 24" class="btn-arrow"><path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
        btn.style.pointerEvents = "";
        form.reset();
      }, 2600);
    });
  }
})();

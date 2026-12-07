/* =========================================================
   Nuraya Medical — interactions & animations
   Vanilla JS, no dependencies.
   ========================================================= */
(function () {
  "use strict";
  var doc = document.documentElement;
  var body = document.body;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Page entrance ---------- */
  function loaded() { requestAnimationFrame(function () { body.classList.add("is-loaded"); }); }
  if (document.readyState === "complete") loaded(); else window.addEventListener("load", loaded);
  setTimeout(loaded, 1200); // safety net if fonts/maps are slow

  /* ---------- Header, progress bar, back-to-top, call bar ---------- */
  var header = document.querySelector(".header");
  var progress = document.querySelector(".progress");
  var toTop = document.querySelector(".to-top");
  var callBar = document.querySelector(".call-bar");
  var ticking = false;

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    var max = doc.scrollHeight - window.innerHeight;
    if (header) header.classList.toggle("is-scrolled", y > 40);
    if (progress) progress.style.transform = "scaleX(" + (max > 0 ? y / max : 0) + ")";
    if (toTop) toTop.classList.toggle("is-visible", y > 700);
    if (callBar) callBar.classList.toggle("is-visible", y > 400);
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  if (toTop) toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });

  /* ---------- Mobile navigation ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var overlay = document.querySelector(".nav-overlay");
  var nav = document.getElementById("site-nav");

  var mobileNav = window.matchMedia("(max-width: 980px)");
  function setNav(open) {
    var wasOpen = body.classList.contains("nav-open");
    body.classList.toggle("nav-open", open);
    if (toggle) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }
    if (open && nav) {
      // move focus into the menu once it slides in
      setTimeout(function () { var first = nav.querySelector("a"); if (first) first.focus(); }, 60);
    } else if (wasOpen && toggle && mobileNav.matches) {
      toggle.focus(); // return focus to the button that opened the menu
    }
  }
  // Keep keyboard focus inside the open mobile menu (focus trap)
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Tab" || !body.classList.contains("nav-open") || !nav) return;
    // DOM order: menu links first, then the close button
    var items = Array.prototype.slice.call(nav.querySelectorAll("a, button")).concat([toggle]);
    var first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  if (toggle) toggle.addEventListener("click", function () { setNav(!body.classList.contains("nav-open")); });
  if (overlay) overlay.addEventListener("click", function () { setNav(false); });
  if (nav) nav.addEventListener("click", function (e) { if (e.target.closest("a")) setNav(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setNav(false); });
  window.addEventListener("resize", function () { if (window.innerWidth > 980) setNav(false); });

  /* ---------- Pause / play animations (WCAG 2.2.2) ---------- */
  var motionBtn = document.querySelector(".motion-toggle");
  function setMotion(paused) {
    doc.classList.toggle("motion-paused", paused);
    if (motionBtn) motionBtn.setAttribute("aria-pressed", paused ? "true" : "false");
    try { localStorage.setItem("jm-motion-paused", paused ? "1" : "0"); } catch (err) {}
  }
  var savedPaused = false;
  try { savedPaused = localStorage.getItem("jm-motion-paused") === "1"; } catch (err) {}
  setMotion(savedPaused || reduceMotion);
  if (motionBtn) motionBtn.addEventListener("click", function () {
    setMotion(!doc.classList.contains("motion-paused"));
  });

  /* ---------- Image fallback: show an icon if a photo can't load ---------- */
  document.querySelectorAll(".media img").forEach(function (img) {
    function fail() { img.closest(".media").classList.add("is-fallback"); }
    if (img.complete && img.naturalWidth === 0 && img.currentSrc) fail();
    img.addEventListener("error", fail);
  });

  /* ---------- Footer year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Staggered scroll reveals ---------- */
  document.querySelectorAll("[data-stagger]").forEach(function (group) {
    var step = parseFloat(group.getAttribute("data-stagger")) || 0.08;
    group.querySelectorAll(":scope > [data-reveal]").forEach(function (el, i) {
      el.style.setProperty("--d", (i * step).toFixed(2) + "s");
    });
  });

  var revealEls = document.querySelectorAll("[data-reveal]");
  var counters = document.querySelectorAll("[data-count]");

  function countUp(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    if (reduceMotion) { el.textContent = target; return; }
    var dur = 1600, start = null;
    function frame(t) {
      if (!start) start = t;
      var p = Math.min((t - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -60px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });

    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        countUp(entry.target);
        co.unobserve(entry.target);
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { el.textContent = "0"; co.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Hero parallax (desktop pointer only) ---------- */
  var visual = document.querySelector(".hero__visual");
  if (visual && !reduceMotion && window.matchMedia("(pointer: fine)").matches) {
    var hero = document.querySelector(".hero");
    var cards = visual.querySelectorAll(".float-card");
    hero.addEventListener("mousemove", function (e) {
      var r = hero.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      cards.forEach(function (c, i) {
        var depth = (i + 1) * 10;
        c.style.translate = (x * depth) + "px " + (y * depth) + "px";
      });
    });
    hero.addEventListener("mouseleave", function () { cards.forEach(function (c) { c.style.translate = "0 0"; }); });
  }

  /* ---------- FAQ smooth accordion ---------- */
  document.querySelectorAll(".faq details").forEach(function (d) {
    var summary = d.querySelector("summary");
    var content = d.querySelector(".faq__body");
    if (!summary || !content || reduceMotion) return;
    summary.addEventListener("click", function (e) {
      e.preventDefault();
      if (d.open) {
        var h = content.offsetHeight;
        content.animate([{ height: h + "px", opacity: 1 }, { height: "0px", opacity: 0 }], { duration: 300, easing: "ease" })
          .onfinish = function () { d.open = false; };
      } else {
        d.open = true;
        var h2 = content.offsetHeight;
        content.animate([{ height: "0px", opacity: 0 }, { height: h2 + "px", opacity: 1 }], { duration: 380, easing: "cubic-bezier(.16,1,.3,1)" });
      }
    });
  });

  /* ---------- Product filters ---------- */
  var buttons = document.querySelectorAll(".filter-btn");
  var cardsP = document.querySelectorAll(".product-card");
  var countEl = document.getElementById("product-count");

  function updateCount() {
    if (!countEl) return;
    var n = 0;
    cardsP.forEach(function (c) { if (!c.classList.contains("is-hidden")) n++; });
    countEl.textContent = "Showing " + n + " of " + cardsP.length + " categories";
  }
  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var f = btn.getAttribute("data-filter");
      buttons.forEach(function (b) { b.classList.toggle("is-active", b === btn); b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
      cardsP.forEach(function (c) { c.classList.add("is-hiding"); });
      setTimeout(function () {
        cardsP.forEach(function (c) {
          var show = f === "all" || c.getAttribute("data-cat") === f;
          c.classList.toggle("is-hidden", !show);
          c.classList.add("is-visible");
        });
        requestAnimationFrame(function () {
          cardsP.forEach(function (c) { c.classList.remove("is-hiding"); });
        });
        updateCount();
      }, reduceMotion ? 0 : 280);
    });
  });
  updateCount();

})();

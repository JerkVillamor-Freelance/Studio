/* ==========================================================================
   THE VISUAL ATELIER — Interactions
   ========================================================================== */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Sticky nav background on scroll ---------- */
  var nav = document.getElementById("site-nav");
  function onScrollNav() {
    if (window.scrollY > 40) {
      nav.classList.add("is-scrolled");
    } else {
      nav.classList.remove("is-scrolled");
    }
  }
  onScrollNav();
  window.addEventListener("scroll", onScrollNav, { passive: true });

  /* ---------- Mobile menu toggle ---------- */
  var navToggle = document.getElementById("navToggle");
  var mobileMenu = document.getElementById("mobileMenu");
  if (navToggle && mobileMenu) {
    navToggle.addEventListener("click", function () {
      var isOpen = mobileMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      navToggle.classList.toggle("is-open", isOpen);
    });
    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileMenu.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll("[data-reveal]");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------- Workflow stepper scroll-spy ---------- */
  var steps = Array.prototype.slice.call(document.querySelectorAll(".step"));
  var stepperNum = document.getElementById("stepperNum");
  var stepperTitle = document.getElementById("stepperTitle");
  var stepperPlate = document.getElementById("stepperPlate");
  var stepTones = ["tone4", "tone7", "tone2", "tone1", "tone6", "tone3", "tone8"];

  function setActiveStep(step) {
    if (!step || step.classList.contains("is-active")) return;
    steps.forEach(function (s) { s.classList.remove("is-active"); });
    step.classList.add("is-active");

    var index = steps.indexOf(step);
    var num = step.querySelector(".step__num");
    var title = step.querySelector(".step__title");
    if (stepperNum && num) stepperNum.textContent = num.textContent;
    if (stepperTitle && title) stepperTitle.textContent = title.textContent;
    if (stepperPlate && index > -1) {
      stepperPlate.className = "plate plate--stepper plate--" + stepTones[index % stepTones.length];
    }
  }

  if (steps.length && "IntersectionObserver" in window) {
    var stepperObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActiveStep(entry.target);
          }
        });
      },
      { threshold: 0.5, rootMargin: "-20% 0px -35% 0px" }
    );
    steps.forEach(function (s) { stepperObserver.observe(s); });
  }

  /* ---------- Before / After slider ---------- */
  var baRange = document.getElementById("baRange");
  var baAfter = document.getElementById("baAfter");
  var baHandle = document.getElementById("baHandle");

  function updateBaSlider(value) {
    var pct = Math.max(0, Math.min(100, value));
    if (baAfter) baAfter.style.clipPath = "inset(0 " + (100 - pct) + "% 0 0)";
    if (baHandle) baHandle.style.left = pct + "%";
  }

  if (baRange) {
    updateBaSlider(baRange.value);
    baRange.addEventListener("input", function () {
      updateBaSlider(this.value);
    });
  }

  /* allow dragging directly on the frame for a more tactile feel */
  var baFrame = document.querySelector(".ba-slider__frame");
  if (baFrame && baRange) {
    var dragging = false;

    function setFromClientX(clientX) {
      var rect = baFrame.getBoundingClientRect();
      var pct = ((clientX - rect.left) / rect.width) * 100;
      pct = Math.max(0, Math.min(100, pct));
      baRange.value = pct;
      updateBaSlider(pct);
    }

    baFrame.addEventListener("pointerdown", function (e) {
      dragging = true;
      setFromClientX(e.clientX);
    });
    window.addEventListener("pointermove", function (e) {
      if (dragging) setFromClientX(e.clientX);
    });
    window.addEventListener("pointerup", function () {
      dragging = false;
    });
  }

  /* ---------- Smooth-scroll offset correction for fixed nav ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      var targetId = this.getAttribute("href");
      if (targetId.length < 2) return;
      var target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.pageYOffset - 72;
      window.scrollTo({ top: top, behavior: reduceMotion ? "auto" : "smooth" });
    });
  });
})();

// GreenHarvest Farms — small vanilla JS interactions only.
(function () {
  "use strict";

  // Mobile navigation
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
      }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
        toggle.focus();
      }
    });
  }

  // Product category filter (products.html)
  var filterButtons = document.querySelectorAll(".filter-btn");
  var productCards = document.querySelectorAll("[data-category]");
  var filterStatus = document.getElementById("filter-status");
  if (filterButtons.length && productCards.length) {
    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        var filter = button.getAttribute("data-filter");
        filterButtons.forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === button));
        });
        var visible = 0;
        productCards.forEach(function (card) {
          var show = filter === "all" || card.getAttribute("data-category") === filter;
          card.hidden = !show;
          if (show) visible += 1;
        });
        if (filterStatus) {
          filterStatus.textContent =
            "Showing " + visible + " product" + (visible === 1 ? "" : "s") +
            (filter === "all" ? " in all categories." : " in this category.");
        }
      });
    });
  }

  // Product gallery thumbnails (product.html)
  var mainImage = document.getElementById("gallery-main-img");
  var thumbs = document.querySelectorAll(".thumb");
  if (mainImage && thumbs.length) {
    thumbs.forEach(function (thumb) {
      thumb.addEventListener("click", function () {
        mainImage.src = thumb.getAttribute("data-full");
        mainImage.alt = thumb.getAttribute("data-alt") || mainImage.alt;
        thumbs.forEach(function (t) {
          t.setAttribute("aria-pressed", String(t === thumb));
        });
      });
    });
  }

  // Quantity stepper (product.html, demo only)
  var qtyOutput = document.getElementById("qty-output");
  if (qtyOutput) {
    var qty = 1;
    document.querySelectorAll("[data-qty]").forEach(function (button) {
      button.addEventListener("click", function () {
        qty += button.getAttribute("data-qty") === "plus" ? 1 : -1;
        if (qty < 1) qty = 1;
        if (qty > 20) qty = 20;
        qtyOutput.textContent = String(qty);
        qtyOutput.setAttribute("aria-label", qty + " selected");
      });
    });
  }

  // Demo form: never sends anything, just confirms on screen.
  document.querySelectorAll("form[data-demo-form]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var status = form.querySelector(".form-status");
      if (status) {
        status.textContent =
          "Thank you — this is a demo form, so nothing was sent. " +
          "On the live site this enquiry would go straight to the farm inbox.";
        status.classList.add("show");
        status.setAttribute("tabindex", "-1");
        status.focus();
      }
      form.reset();
    });
  });

  // Hero image slider (index.html): 4 agriculture slides, crossfade.
  var hero = document.querySelector(".hero");
  var slides = document.querySelectorAll(".hero-slide");
  var dots = document.querySelectorAll(".hero-dot");
  if (hero && slides.length > 1) {
    var current = 0;
    var timer = null;
    var paused = false;
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function show(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach(function (slide, i) {
        var active = i === current;
        slide.classList.toggle("is-active", active);
        if (active) {
          slide.removeAttribute("aria-hidden");
        } else {
          slide.setAttribute("aria-hidden", "true");
        }
      });
      dots.forEach(function (dot, i) {
        var active = i === current;
        dot.classList.toggle("is-active", active);
        if (active) {
          dot.setAttribute("aria-current", "true");
        } else {
          dot.removeAttribute("aria-current");
        }
      });
    }
    function stop() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    }
    function start() {
      stop();
      if (!reduceMotion.matches && !document.hidden && !paused) {
        timer = window.setInterval(function () { show(current + 1); }, 5000);
      }
    }
    function restart() { start(); }

    var prev = hero.querySelector("[data-slide-prev]");
    var next = hero.querySelector("[data-slide-next]");
    if (prev) prev.addEventListener("click", function () { show(current - 1); restart(); });
    if (next) next.addEventListener("click", function () { show(current + 1); restart(); });
    dots.forEach(function (dot) {
      dot.addEventListener("click", function () {
        show(parseInt(dot.getAttribute("data-slide-to"), 10) || 0);
        restart();
      });
    });
    hero.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") { show(current - 1); restart(); }
      if (event.key === "ArrowRight") { show(current + 1); restart(); }
    });
    hero.addEventListener("mouseenter", function () { paused = true; stop(); });
    hero.addEventListener("mouseleave", function () { paused = false; start(); });
    hero.addEventListener("focusin", function () { paused = true; stop(); });
    hero.addEventListener("focusout", function (event) {
      if (!hero.contains(event.relatedTarget)) { paused = false; start(); }
    });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) { stop(); } else { start(); }
    });
    if (reduceMotion.addEventListener) {
      reduceMotion.addEventListener("change", start);
    }
    show(0);
    start();
  }

  // Footer year
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();

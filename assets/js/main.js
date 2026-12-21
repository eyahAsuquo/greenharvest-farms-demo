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

  // Quantity stepper (product detail pages)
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

  // Enquiry form: confirms on screen.
  document.querySelectorAll("form[data-demo-form]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var status = form.querySelector(".form-status");
      if (status) {
        status.textContent =
          "Thank you — your enquiry is with the farm. We reply within one working day.";
        status.classList.add("show");
        status.setAttribute("tabindex", "-1");
        status.focus();
      }
      form.reset();
    });
  });

  // Hero image slider (index.html): 4 agriculture slides on a sliding
  // track, auto-scrolling every 4s. No hover/focus pause (Asuquo wants it
  // scrolling automatically); pauses only when the tab is hidden, and the
  // timer restarts after manual control use. Reduced motion: no auto-play.
  var hero = document.querySelector(".hero");
  var track = document.getElementById("hero-track");
  var slides = document.querySelectorAll(".hero-slide");
  var dots = document.querySelectorAll(".hero-dot");
  var progressBar = document.getElementById("hero-progress-bar");
  if (hero && track && slides.length > 1) {
    var SLIDE_MS = 4000;
    var current = 0;
    // Clone of slide 1 at the end so the loop scrolls forward seamlessly
    // instead of rewinding backwards through every slide.
    var clone = slides[0].cloneNode(true);
    clone.classList.remove("is-active");
    clone.setAttribute("aria-hidden", "true");
    track.appendChild(clone);
    var timer = null;
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function runProgress() {
      if (!progressBar) return;
      progressBar.classList.remove("run");
      void progressBar.offsetWidth; // restart the CSS animation
      if (!reduceMotion.matches && !document.hidden) {
        progressBar.classList.add("run");
      }
    }
    function show(index) {
      if (index >= slides.length) {
        // Scroll forward onto the clone, then snap back to real slide 1.
        current = 0;
        track.style.transform = "translateX(-" + slides.length * 100 + "%)";
        window.setTimeout(function () {
          track.style.transition = "none";
          track.style.transform = "translateX(0%)";
          void track.offsetWidth;
          track.style.transition = "";
        }, 850);
      } else if (index < 0) {
        // Jump to the clone position, then scroll back to the last slide.
        current = slides.length - 1;
        track.style.transition = "none";
        track.style.transform = "translateX(-" + slides.length * 100 + "%)";
        void track.offsetWidth;
        track.style.transition = "";
        track.style.transform = "translateX(-" + current * 100 + "%)";
      } else {
        current = index;
        track.style.transform = "translateX(-" + current * 100 + "%)";
      }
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
      runProgress();
    }
    function stop() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
      if (progressBar) progressBar.classList.remove("run");
    }
    function start() {
      stop();
      if (!reduceMotion.matches && !document.hidden) {
        timer = window.setInterval(function () { show(current + 1); }, SLIDE_MS);
        runProgress();
      }
    }

    var prev = hero.querySelector("[data-slide-prev]");
    var next = hero.querySelector("[data-slide-next]");
    if (prev) prev.addEventListener("click", function () { show(current - 1); start(); });
    if (next) next.addEventListener("click", function () { show(current + 1); start(); });
    dots.forEach(function (dot) {
      dot.addEventListener("click", function () {
        show(parseInt(dot.getAttribute("data-slide-to"), 10) || 0);
        start();
      });
    });
    hero.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") { show(current - 1); start(); }
      if (event.key === "ArrowRight") { show(current + 1); start(); }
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

/* ---------- Cart, WhatsApp checkout, animations ---------- */
(function () {
  "use strict";
  var WHATSAPP_NUMBER = "15550123456"; // placeholder — replace with the farm's real WhatsApp number
  var PRODUCTS = {
    "heirloom-tomatoes": { name: "Heirloom Tomatoes", price: 4.50, unit: "kg", img: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=200&q=80" },
    "rainbow-carrots": { name: "Rainbow Carrots", price: 2.80, unit: "bunch", img: "https://images.unsplash.com/photo-1445282768818-728615cc910a?auto=format&fit=crop&w=200&q=80" },
    "salad-greens-box": { name: "Salad Greens Box", price: 7.50, unit: "box", img: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=200&q=80" },
    "asparagus-bundle": { name: "Asparagus Bundle", price: 5.90, unit: "bundle", img: "https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=200&q=80" },
    "field-strawberries": { name: "Field Strawberries", price: 5.25, unit: "punnet", img: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=200&q=80" },
    "orchard-apples": { name: "Orchard Apples", price: 3.60, unit: "kg", img: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=200&q=80" },
    "free-range-eggs": { name: "Free-Range Eggs", price: 6.00, unit: "dozen", img: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=200&q=80" },
    "cold-pressed-olive-oil": { name: "Cold-Pressed Olive Oil", price: 14.00, unit: "500ml", img: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=200&q=80" },
    "family-veg-box": { name: "Family Veg Box", price: 28.00, unit: "box", img: "https://images.unsplash.com/photo-1518843875459-f738682238a6?auto=format&fit=crop&w=200&q=80" }
  };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function money(n) { return "$" + n.toFixed(2); }

  var cart = {};
  try { cart = JSON.parse(window.localStorage.getItem("gh_cart") || "{}") || {}; } catch (e) { cart = {}; }
  Object.keys(cart).forEach(function (k) { if (!PRODUCTS[k] || !(cart[k] > 0)) delete cart[k]; });
  function save() { try { window.localStorage.setItem("gh_cart", JSON.stringify(cart)); } catch (e) {} }
  function count() { return Object.keys(cart).reduce(function (a, k) { return a + cart[k]; }, 0); }
  function total() { return Object.keys(cart).reduce(function (a, k) { return a + PRODUCTS[k].price * cart[k]; }, 0); }

  /* Build drawer, modal, toast */
  var wrap = document.createElement("div");
  wrap.innerHTML =
    '<div class="cart-overlay" data-cart-overlay></div>' +
    '<aside class="cart-drawer" data-cart-drawer role="dialog" aria-modal="true" aria-label="Your cart" aria-hidden="true">' +
      '<div class="cart-head"><h2>Your cart</h2>' +
      '<button class="cart-close" type="button" data-close-cart aria-label="Close cart"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button></div>' +
      '<div class="cart-items" data-cart-items></div>' +
      '<div class="cart-foot" data-cart-foot>' +
        '<div class="cart-total-row"><span>Total</span><span data-cart-total>$0.00</span></div>' +
        '<button class="btn btn-primary" type="button" data-checkout>Checkout</button>' +
        '<p class="note">Checkout continues on WhatsApp — we confirm your order there.</p>' +
      '</div></aside>' +
    '<div class="modal-overlay" data-modal-overlay>' +
      '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="checkout-title">' +
        '<div class="wa-badge" aria-hidden="true"><svg viewBox="0 0 24 24" width="30" height="30" fill="#fff"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.3z"/></svg></div>' +
        '<h2 id="checkout-title">You will be redirected to WhatsApp</h2>' +
        '<p>To complete your order, we will take you to <strong>WhatsApp</strong> with your order summary ready to send. ' +
        'The farm confirms availability, collection or delivery, and payment with you there — nothing is charged on this website.</p>' +
        '<div class="summary"><ul data-modal-summary></ul></div>' +
        '<div class="modal-actions">' +
          '<a class="btn btn-whatsapp" data-wa-continue href="#" target="_blank" rel="noopener">Continue to WhatsApp</a>' +
          '<button class="cancel" type="button" data-modal-cancel>Cancel — keep shopping</button>' +
        '</div></div></div>' +
    '<div class="toast" data-toast role="status" aria-live="polite"></div>';
  document.body.appendChild(wrap);

  var drawer = wrap.querySelector("[data-cart-drawer]");
  var overlay = wrap.querySelector("[data-cart-overlay]");
  var itemsEl = wrap.querySelector("[data-cart-items]");
  var footEl = wrap.querySelector("[data-cart-foot]");
  var totalEl = wrap.querySelector("[data-cart-total]");
  var modalOverlay = wrap.querySelector("[data-modal-overlay]");
  var toast = wrap.querySelector("[data-toast]");
  var lastFocus = null;

  function render(bump) {
    var n = count();
    document.querySelectorAll("[data-cart-count]").forEach(function (badge) {
      badge.textContent = String(n);
      badge.hidden = n === 0;
      if (bump && n > 0 && !reduceMotion) {
        badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump");
      }
    });
    document.querySelectorAll("[data-open-cart]").forEach(function (b) {
      b.setAttribute("aria-label", "Open cart, " + n + (n === 1 ? " item" : " items"));
    });
    var keys = Object.keys(cart);
    if (!keys.length) {
      itemsEl.innerHTML = '<div class="cart-empty"><span class="big" aria-hidden="true"><svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 11-1 9"/><path d="m19 11-4-7"/><path d="M2 11h20"/><path d="m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4"/><path d="M4.5 15.5h15"/><path d="m5 11 4-7"/><path d="m9 11 1 9"/></svg></span>' +
        '<p>Your cart is empty.</p><p><a href="products.html">Browse this season\u2019s harvest →</a></p></div>';
      footEl.style.display = "none";
    } else {
      footEl.style.display = "";
      itemsEl.innerHTML = keys.map(function (k) {
        var p = PRODUCTS[k], q = cart[k];
        return '<div class="cart-item"><img src="' + p.img + '" alt="">' +
          '<div><h3>' + p.name + '</h3><span class="unit-price">' + money(p.price) + ' / ' + p.unit + '</span><br>' +
          '<span class="cart-qty"><button type="button" data-cart-dec="' + k + '" aria-label="Decrease quantity of ' + p.name + '">−</button>' +
          '<output aria-label="' + q + ' in cart">' + q + '</output>' +
          '<button type="button" data-cart-inc="' + k + '" aria-label="Increase quantity of ' + p.name + '">+</button></span> ' +
          '<button class="cart-remove" type="button" data-cart-remove="' + k + '">Remove</button></div>' +
          '<span class="line-total">' + money(p.price * q) + '</span></div>';
      }).join("");
    }
    totalEl.textContent = money(total());
  }

  var toastTimer = null;
  function showToast(msg) {
    toast.innerHTML = msg;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toast.classList.remove("show"); }, 2600);
  }

  function addToCart(slug, qty) {
    if (!PRODUCTS[slug]) return;
    cart[slug] = Math.min(99, (cart[slug] || 0) + (qty || 1));
    save(); render(true);
    showToast('<svg class="icon-inline" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg> ' + PRODUCTS[slug].name + ' added to cart');
  }
  document.querySelectorAll("[data-add-to-cart]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var qty = 1, from = btn.getAttribute("data-qty-from");
      if (from) {
        var out = document.getElementById(from);
        if (out) qty = parseInt(out.textContent, 10) || 1;
      }
      addToCart(btn.getAttribute("data-add-to-cart"), qty);
    });
  });

  function openCart() {
    lastFocus = document.activeElement;
    drawer.classList.add("open"); overlay.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("cart-open");
    var c = drawer.querySelector("[data-close-cart]"); if (c) c.focus();
  }
  function closeCart() {
    drawer.classList.remove("open"); overlay.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("cart-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.querySelectorAll("[data-open-cart]").forEach(function (b) {
    b.addEventListener("click", openCart);
  });
  overlay.addEventListener("click", closeCart);
  wrap.querySelector("[data-close-cart]").addEventListener("click", closeCart);
  itemsEl.addEventListener("click", function (e) {
    var inc = e.target.closest("[data-cart-inc]"),
        dec = e.target.closest("[data-cart-dec]"),
        rem = e.target.closest("[data-cart-remove]");
    if (inc) { cart[inc.getAttribute("data-cart-inc")] = Math.min(99, cart[inc.getAttribute("data-cart-inc")] + 1); }
    else if (dec) {
      var k = dec.getAttribute("data-cart-dec");
      cart[k] -= 1; if (cart[k] < 1) delete cart[k];
    } else if (rem) { delete cart[rem.getAttribute("data-cart-remove")]; }
    else return;
    save(); render(false);
  });

  /* Checkout: notice first, then WhatsApp */
  function orderLines() {
    return Object.keys(cart).map(function (k) {
      var p = PRODUCTS[k];
      return { text: cart[k] + " × " + p.name + " (" + money(p.price) + " / " + p.unit + ")",
               amount: p.price * cart[k] };
    });
  }
  function openCheckout() {
    if (!count()) return;
    var lines = orderLines();
    wrap.querySelector("[data-modal-summary]").innerHTML =
      lines.map(function (l) { return "<li><span>" + l.text + "</span><span>" + money(l.amount) + "</span></li>"; }).join("") +
      '<li class="grand"><span>Total</span><span>' + money(total()) + "</span></li>";
    var msg = "Hello GreenHarvest Farms! I would like to order:\n" +
      lines.map(function (l) { return "• " + l.text + " — " + money(l.amount); }).join("\n") +
      "\nTotal: " + money(total()) +
      "\nPlease confirm availability and collection/delivery. Thank you!";
    wrap.querySelector("[data-wa-continue]").href =
      "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg);
    closeCart();
    modalOverlay.classList.add("open");
    var cont = wrap.querySelector("[data-wa-continue]"); if (cont) cont.focus();
  }
  function closeCheckout() { modalOverlay.classList.remove("open"); }
  wrap.querySelector("[data-checkout]").addEventListener("click", openCheckout);
  wrap.querySelector("[data-modal-cancel]").addEventListener("click", closeCheckout);
  modalOverlay.addEventListener("click", function (e) { if (e.target === modalOverlay) closeCheckout(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeCheckout(); closeCart(); }
  });
  render(false);

  /* Sticky header shadow/shrink */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 24); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* Scroll reveal with stagger */
  var revealEls = document.querySelectorAll(
    "[data-reveal], .section-head, .split > div, .step, .quote, .value, .member, .cta-band, .timeline-item, .form-card, .info-card");
  if (!reduceMotion && "IntersectionObserver" in window) {
    revealEls.forEach(function (el, i) {
      el.classList.add("reveal");
      el.style.setProperty("--d", ((i % 3) * 0.12) + "s");
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* Animated stat counters */
  var counters = document.querySelectorAll("[data-count]");
  function animateCount(el) {
    var target = parseInt(el.getAttribute("data-count"), 10) || 0;
    var suffix = el.getAttribute("data-suffix") || "";
    if (reduceMotion || target === 0) { el.textContent = target.toLocaleString() + suffix; return; }
    var start = null, dur = 1400;
    function frame(ts) {
      if (!start) start = ts;
      var p = Math.min(1, (ts - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString() + suffix;
      if (p < 1) window.requestAnimationFrame(frame);
    }
    window.requestAnimationFrame(frame);
  }
  if ("IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { animateCount(en.target); cio.unobserve(en.target); }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    counters.forEach(animateCount);
  }
})();

/* =========================================================
   Shutterbug Gallery — interactions & motion
   Libraries (in /assets/vendor): GSAP + ScrollTrigger + SplitText + Flip, Lenis.
   Rule: content is always visible without JS. Motion is an enhancement.
   ========================================================= */
(function () {
  "use strict";

  var root = document.documentElement;
  var body = document.body;
  var hasGSAP = !!(window.gsap && window.ScrollTrigger);
  var motion = root.classList.contains("motion") && hasGSAP;
  if (!motion) root.classList.remove("motion");
  window.__motionReady = true;

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Testimonials take turns (only when there are several) ---------- */
  (function () {
    var tms = $$(".quote .tm");
    if (tms.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var i = 0, box = tms[0].parentNode, paused = false;
    box.addEventListener("mouseenter", function () { paused = true; });
    box.addEventListener("mouseleave", function () { paused = false; });
    setInterval(function () {
      if (paused || document.hidden) return;
      tms[i].classList.remove("is-on");
      i = (i + 1) % tms.length;
      tms[i].classList.add("is-on");
    }, 9000);
  })();

  var lenis = null;

  /* ---------------------------------------------------------
     1. Smooth scrolling (Lenis) synced with GSAP ScrollTrigger
     --------------------------------------------------------- */
  if (motion) {
    gsap.registerPlugin(ScrollTrigger);
    if (window.SplitText) gsap.registerPlugin(SplitText);
    if (window.Flip) gsap.registerPlugin(Flip);

    if (window.Lenis) {
      lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
      gsap.ticker.lagSmoothing(0);
    }
  }

  /* ---------------------------------------------------------
     2. Header: solid after scrolling, hides on scroll-down
     --------------------------------------------------------- */
  var header = $(".site-header");
  var lastY = window.scrollY;
  function onScroll() {
    var y = window.scrollY;
    if (!header) return;
    header.classList.toggle("is-solid", y > 40);
    if (!body.classList.contains("menu-open")) {
      header.classList.toggle("is-hidden", y > lastY + 2 && y > 500);
      if (y < lastY - 2) header.classList.remove("is-hidden");
    }
    lastY = y;
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------------------------------------------------------
     3. Mobile menu
     --------------------------------------------------------- */
  var toggle = $(".menu-toggle");
  var menu = $("#menu");
  function setMenu(open) {
    body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    $(".label", toggle).textContent = open ? "Close" : "Menu";
    if (open) { menu.removeAttribute("inert"); } else { menu.setAttribute("inert", ""); }
    if (lenis) { open ? lenis.stop() : lenis.start(); }
    if (open) { var first = $("a", menu); if (first) setTimeout(function () { first.focus(); }, 300); }
  }
  if (toggle && menu) {
    menu.setAttribute("inert", "");
    toggle.addEventListener("click", function () { setMenu(!body.classList.contains("menu-open")); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && body.classList.contains("menu-open")) { setMenu(false); toggle.focus(); }
    });
  }

  /* ---------------------------------------------------------
     4. Back to top
     --------------------------------------------------------- */
  $$(".to-top").forEach(function (b) {
    b.addEventListener("click", function () {
      if (lenis) lenis.scrollTo(0, { duration: 1.8 });
      else window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  /* ---------------------------------------------------------
     5. Portfolio: filters (GSAP Flip) + lightbox (<dialog>)
     --------------------------------------------------------- */
  var gallery = $(".gallery");
  if (gallery) {
    var items = $$(".g-item", gallery);
    var filterBtns = $$(".filters button");

    function applyFilter(btn, animate) {
        var f = btn.getAttribute("data-filter");
        filterBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
        if (window.__galleryIntro) window.__galleryIntro();   /* stop the scroll-in effect, show all */
        var state = animate && motion && window.Flip ? Flip.getState(items) : null;
        items.forEach(function (it) {
          it.classList.toggle("is-hidden", f !== "all" && it.getAttribute("data-cat") !== f);
        });
        if (state) {
          Flip.from(state, {
            duration: 0.85, ease: "power3.inOut", absolute: true, scale: true,
            onEnter: function (els) { return gsap.fromTo(els, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.7, delay: 0.2 }); },
            onLeave: function (els) { return gsap.to(els, { opacity: 0, scale: 0.94, duration: 0.5 }); },
            onComplete: function () { ScrollTrigger.refresh(); }
          });
        } else if (motion) { ScrollTrigger.refresh(); }
    }
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () { applyFilter(btn, true); });
    });
    /* Arriving from a chapter link, e.g. portfolio.html#haldi */
    var hashBtn = location.hash && $('.filters button[data-filter="' + location.hash.slice(1).replace(/[^a-z-]/g, "") + '"]');
    if (hashBtn) {
      window.__pendingFilter = function () { applyFilter(hashBtn, false); };
      window.__scrollToGallery = true;
      if (!motion) {
        applyFilter(hashBtn, false);
        window.__pendingFilter = null;
        setTimeout(function () { $(".filters").scrollIntoView(); }, 0);
      }
    }

    var dlg = $(".lightbox");
    var lbImg = $(".lb-stage img", dlg);
    var lbT = $(".lb-bottom .t", dlg);
    var lbC = $(".lb-bottom .c", dlg);
    var lbCount = $(".lb-count", dlg);
    var list = [], idx = 0;

    function visibleButtons() {
      return items.filter(function (it) { return !it.classList.contains("is-hidden"); })
        .map(function (it) { return $("button", it); });
    }
    function render() {
      var b = list[idx], img = $("img", b);
      // full-size photo in the viewer; the browser picks the 1000px copy on phones
      if (img.srcset) { lbImg.srcset = img.srcset; lbImg.sizes = "100vw"; }
      lbImg.src = img.getAttribute("src");
      lbImg.alt = img.alt;
      lbT.textContent = b.getAttribute("data-title");
      lbC.textContent = b.getAttribute("data-label");
      lbCount.textContent = pad(idx + 1) + " / " + pad(list.length);
      var cta = $(".lb-cta", dlg);
      if (cta) cta.href = "https://wa.me/" + cta.getAttribute("data-whatsapp") + "?text=" +
        encodeURIComponent("Hi Sankesh, I saw \u201c" + b.getAttribute("data-title") + "\u201d on your website and I\u2019d like to book a shoot.");
      if (motion) gsap.fromTo(lbImg, { opacity: 0, rotationY: dir * 22, x: dir * 70, scale: 0.96, transformPerspective: 1400 },
        { opacity: 1, rotationY: 0, x: 0, scale: 1, duration: 0.9, ease: "expo.out" });
    }
    var dir = 0;
    function pad(n) { return (n < 10 ? "0" : "") + n; }
    function step(d) { dir = d; idx = (idx + d + list.length) % list.length; render(); }

    items.forEach(function (it) {
      var b = $("button", it);
      b.addEventListener("click", function () {
        list = visibleButtons();
        idx = list.indexOf(b);
        dir = 0;
        render();
        dlg.showModal();
        if (lenis) lenis.stop();
      });
    });
    $(".lb-close", dlg).addEventListener("click", function () { dlg.close(); });
    $(".lb-prev", dlg).addEventListener("click", function () { step(-1); });
    $(".lb-next", dlg).addEventListener("click", function () { step(1); });
    dlg.addEventListener("close", function () { if (lenis) lenis.start(); });
    dlg.addEventListener("click", function (e) {
      if (e.target === dlg || e.target.classList.contains("lb-stage")) dlg.close();
    });
    dlg.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    });
    var sx = null;
    dlg.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    dlg.addEventListener("touchend", function (e) {
      if (sx === null) return;
      var dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    });
  }

  /* ---------------------------------------------------------
     6. FAQ: smooth open/close
     --------------------------------------------------------- */
  $$(".faq details").forEach(function (d) {
    var s = $("summary", d), a = $(".answer", d);
    s.addEventListener("click", function (e) {
      if (!motion) return;
      e.preventDefault();
      if (d.open) {
        gsap.to(a, { height: 0, duration: 0.6, ease: "power3.inOut", onComplete: function () {
          d.open = false; gsap.set(a, { clearProps: "height" }); ScrollTrigger.refresh();
        } });
      } else {
        d.open = true;
        gsap.from(a, { height: 0, duration: 0.7, ease: "power3.out", onComplete: function () { ScrollTrigger.refresh(); } });
      }
    });
  });

  /* ---------------------------------------------------------
     7. Contact form (prototype only — not connected yet)
     --------------------------------------------------------- */
  /* The enquiry is sent through WhatsApp (or email) with every detail
     filled in, so no server is needed. Number and email live on the <form>. */
  var form = $("#enquiry");
  if (form) {
    var buildMessage = function () {
      var f = form.elements, v = function (n) { return (f[n] && f[n].value || "").trim(); };
      var services = $$('input[name="services"]:checked', form).map(function (c) { return c.value; }).join(", ");
      var lines = [
        "Hi Sankesh, I'd like to check your availability.",
        "",
        "Name: " + v("name") + (v("partner") ? " & " + v("partner") : ""),
        "Email: " + v("email"),
        "Phone: " + v("phone"),
        "Wedding date: " + v("date"),
        v("venue") ? "Venue & city: " + v("venue") : null,
        services ? "Interested in: " + services : null,
        v("source") ? "Heard about you via: " + v("source") : null,
        v("message") ? "\nAbout our day: " + v("message") : null
      ];
      return lines.filter(function (l) { return l !== null; }).join("\n");
    };
    var showStatus = function () {
      var st = $(".form-status", form);
      st.classList.add("show"); st.setAttribute("tabindex", "-1"); st.focus();
    };
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      window.open("https://wa.me/" + form.getAttribute("data-whatsapp") + "?text=" + encodeURIComponent(buildMessage()), "_blank", "noopener");
      showStatus();
    });
    var emailBtn = $('[data-send="email"]', form);
    if (emailBtn) emailBtn.addEventListener("click", function () {
      if (!form.reportValidity()) return;
      location.href = "mailto:" + form.getAttribute("data-email") + "?subject=" + encodeURIComponent("Wedding enquiry") + "&body=" + encodeURIComponent(buildMessage());
      showStatus();
    });
  }

  if (!motion) return; /* ---- everything below is animation only ---- */

  /* ---------------------------------------------------------
     8. Page curtain: preloader on first visit, quick wipe after
     --------------------------------------------------------- */
  var curtain = $(".curtain");
  var firstVisit = false;
  try { firstVisit = !sessionStorage.getItem("sg-visited"); sessionStorage.setItem("sg-visited", "1"); } catch (e) {}

  var intro = gsap.timeline({ paused: true });

  function runCurtain() {
    var tl = gsap.timeline();
    if (firstVisit) {
      tl.from(".curtain .mark .l1", { yPercent: 110, duration: 1.1, ease: "expo.out" })
        .from(".curtain .mark .l2", { opacity: 0, y: 10, duration: 0.8, ease: "power2.out" }, "-=.6")
        .to(".curtain .bar i", { scaleX: 1, duration: 1.0, ease: "power2.inOut" }, "-=.7")
        .to(curtain, { yPercent: -100, duration: 1.15, ease: "expo.inOut" }, "+=.1")
        .add(function () { intro.play(); }, "-=.55");
    } else {
      gsap.set(".curtain .mark, .curtain .bar", { autoAlpha: 0 });
      tl.to(curtain, { yPercent: -100, duration: 0.95, ease: "expo.inOut", delay: 0.05 })
        .add(function () { intro.play(); }, "-=.5");
    }
  }

  /* Leaving the page: wipe the curtain in, then navigate */
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a");
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target === "_blank" || a.hasAttribute("download") || a.getAttribute("href").charAt(0) === "#") return;
    if (a.protocol !== location.protocol || a.host !== location.host) return;
    if (a.pathname === location.pathname && a.hash) return;
    e.preventDefault();
    var href = a.href;
    gsap.set(".curtain .mark, .curtain .bar", { autoAlpha: 0 });
    gsap.fromTo(curtain, { yPercent: 100 }, { yPercent: 0, duration: 0.75, ease: "expo.inOut", onComplete: function () { location.href = href; } });
  });
  /* Back/forward cache: make sure the curtain is lifted */
  window.addEventListener("pageshow", function (e) { if (e.persisted) gsap.set(curtain, { yPercent: -100 }); });

  /* ---------------------------------------------------------
     9. Reveals
     --------------------------------------------------------- */
  function splitLines(el) {
    var s = SplitText.create(el, { type: "lines", mask: "lines", linesClass: "split-line" });
    gsap.set(el, { visibility: "visible" });
    return s;
  }

  function lineReveal(el, isIntro) {
    if (!window.SplitText) { gsap.set(el, { visibility: "visible" }); return; }
    var s = splitLines(el);
    var tw = {
      yPercent: 110, rotationX: -70, transformOrigin: "50% 100%", transformPerspective: 900,
      duration: 1.4, ease: "expo.out", stagger: 0.09,
      onComplete: function () { s.revert(); gsap.set(el, { visibility: "visible" }); }
    };
    if (isIntro) { intro.from(s.lines, tw, 0.05); }
    else { tw.scrollTrigger = { trigger: el, start: "top 88%", once: true }; gsap.from(s.lines, tw); }
  }

  function initReveals() {
    /* Headings: line-by-line mask reveal */
    $$('[data-reveal="lines"]').forEach(function (el) { lineReveal(el, el.hasAttribute("data-intro")); });

    /* Statement: words light up as you scroll */
    $$('[data-reveal="words"]').forEach(function (el) {
      if (!window.SplitText) { gsap.set(el, { visibility: "visible" }); return; }
      var s = SplitText.create(el, { type: "words" });
      gsap.set(el, { visibility: "visible" });
      gsap.fromTo(s.words, { opacity: 0.14 }, {
        opacity: 1, ease: "none", stagger: 0.1,
        scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 50%", scrub: 0.6 }
      });
    });

    /* Images: curtain-wipe reveal with inner zoom */
    $$('[data-reveal="image"]').forEach(function (el) {
      var img = $("img", el);
      var isIntro = el.hasAttribute("data-intro");
      var tl = isIntro ? intro : gsap.timeline({ scrollTrigger: { trigger: el, start: "top 90%", once: true } });
      var at = isIntro ? 0 : undefined;
      tl.to(el, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "expo.inOut" }, at);
      if (!isIntro && !el.classList.contains("unfold") && !el.closest(".g-item")) {
        tl.fromTo(el, { rotationX: 14, y: 70, transformPerspective: 1400, transformOrigin: "50% 100%" },
          { rotationX: 0, y: 0, duration: 1.8, ease: "expo.out", clearProps: "transform" }, "<");
      }
      if (img && !el.hasAttribute("data-parallax")) {
        tl.from(img, { scale: 1.3, duration: 2, ease: "expo.out", clearProps: "transform" }, isIntro ? 0 : "<");
      }
    });

    /* Fades */
    $$('[data-reveal="fade"]').forEach(function (el) {
      var isIntro = el.hasAttribute("data-intro");
      var tw = { opacity: 1, y: 0, duration: 1.3, ease: "power3.out" };
      if (isIntro) intro.fromTo(el, { opacity: 0, y: 30 }, tw, 0.45);
      else { tw.scrollTrigger = { trigger: el, start: "top 90%", once: true }; gsap.fromTo(el, { opacity: 0, y: 40 }, tw); }
    });
    $$('[data-reveal="stagger"]').forEach(function (el) {
      gsap.fromTo(el.children, { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 1.2, ease: "power3.out", stagger: 0.12,
        scrollTrigger: { trigger: el, start: "top 88%", once: true }
      });
    });

    /* Parallax inside image frames */
    $$("[data-parallax]").forEach(function (frame) {
      var img = $("img", frame);
      if (!img) return;
      gsap.fromTo(img, { yPercent: -6 }, {
        yPercent: 6, ease: "none",
        scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true }
      });
    });

    /* ---- Home hero: photos floating in 3D, flying past as you scroll ---- */
    var h3d = $(".hero3d");
    if (h3d) {
      var stage = $(".h3d-stage", h3d);
      var hcardsAll = $$(".h3d-card", h3d);
      var cards3d = hcardsAll.filter(function (c) { return getComputedStyle(c).display !== "none"; });
      var inners = cards3d.map(function (c) { return $(".h3d-in", c); });
      var isPhone = matchMedia("(max-width: 900px)").matches;
      var baseZ = cards3d.map(function (c) { return parseFloat(getComputedStyle(c).getPropertyValue(isPhone ? "--mz" : "--z")) || 0; });
      var fadeCards = function () {
        var sz = gsap.getProperty(stage, "z") || 0;
        cards3d.forEach(function (c, i) {
          var zEff = baseZ[i] + sz;
          c.style.opacity = Math.max(0, Math.min(1, (950 - zEff) / 380)).toFixed(3);
        });
      };
      gsap.set(stage, { transformOrigin: "50% 50%" });
      intro.fromTo(inners, { z: -1800, opacity: 0 }, { z: 0, opacity: 1, duration: 2.6, ease: "expo.out", stagger: { each: 0.06, from: "start" } }, 0);
      intro.from(".scroll-cue", { opacity: 0, duration: 1 }, 1.4);
      inners.forEach(function (el, i) {
        gsap.to(el, { y: i % 2 ? 16 : -16, rotationZ: i % 2 ? 0.9 : -0.9, duration: 4 + (i % 4) * 0.8, ease: "sine.inOut", yoyo: true, repeat: -1, delay: i * 0.15 });
      });
      if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
        var ryTo = gsap.quickTo(stage, "rotationY", { duration: 1.2, ease: "power3" });
        var rxTo = gsap.quickTo(stage, "rotationX", { duration: 1.2, ease: "power3" });
        h3d.addEventListener("pointermove", function (e) {
          ryTo((e.clientX / window.innerWidth - 0.5) * 12);
          rxTo(-(e.clientY / window.innerHeight - 0.5) * 8);
        });
        h3d.addEventListener("pointerleave", function () { ryTo(0); rxTo(0); });
      } else {
        gsap.fromTo(stage, { rotationY: -4 }, { rotationY: 4, duration: 7, ease: "sine.inOut", yoyo: true, repeat: -1 });
      }
      var hm = gsap.matchMedia();
      hm.add("(min-width: 901px)", function () {
        var tl = gsap.timeline({ scrollTrigger: { trigger: h3d, start: "top top", end: "+=110%", pin: true, scrub: 1, anticipatePin: 1, onUpdate: fadeCards } });
        tl.to(stage, { z: 1500, ease: "power1.in" }, 0)
          .to(".hero3d .hero-content", { opacity: 0, scale: 1.15, ease: "power1.in" }, 0)
          .to(".hero3d .scroll-cue", { opacity: 0, ease: "none", duration: 0.2 }, 0);
      });
      hm.add("(max-width: 900px)", function () {
        gsap.to(stage, { z: 700, ease: "none", scrollTrigger: { trigger: h3d, start: "top top", end: "bottom top", scrub: true, onUpdate: fadeCards } });
        gsap.to(".hero3d .hero-content", { opacity: 0, y: -60, ease: "none", scrollTrigger: { trigger: h3d, start: "30% top", end: "bottom top", scrub: true } });
      });
    }

    /* ---- Chapters: a 3D ring of photos that turns as you scroll ---- */
    var ring = $(".ring");
    if (ring) {
      var rcards = $$(".ring-card", ring);
      var rs = { rot: 0 };
      var us = { off: 0, tgt: 0 };                       /* extra turn from the mouse / finger */
      var applyRing = function () {
        var r = rs.rot + us.off;
        ring.style.setProperty("--rot", r.toFixed(2) + "deg");
        rcards.forEach(function (c, i) {
          var a = (i * 30 + r) * Math.PI / 180;
          var front = Math.cos(a);                       /* 1 = facing you, -1 = behind */
          c.style.opacity = (0.1 + 0.9 * Math.max(0, (front + 0.25) / 1.25)).toFixed(3);
          c.style.pointerEvents = front > 0.55 ? "auto" : "none";
        });
      };
      applyRing();
      var rm = gsap.matchMedia();
      rm.add("(min-width: 901px)", function () {
        gsap.to(rs, { rot: -330, ease: "none", onUpdate: applyRing,
          scrollTrigger: { trigger: ".ring-sec", start: "top top", end: "+=170%", pin: true, scrub: 1, anticipatePin: 1 } });
      });
      rm.add("(max-width: 900px)", function () {
        gsap.to(rs, { rot: -240, ease: "none", onUpdate: applyRing,
          scrollTrigger: { trigger: ".ring-sec", start: "top bottom", end: "bottom top", scrub: 1 } });
      });
      /* Roll the wheel with the cursor: moving the mouse across it turns it,
         dragging or swiping spins it, and it glides to a stop. */
      var scene = $(".ring-scene");
      var lastX = null, lastT = 0, vel = 0, downX = null, dragged = false;
      var finePtr = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      scene.addEventListener("pointermove", function (e) {
        var now = performance.now();
        if (lastX !== null) {
          var dx = e.clientX - lastX;
          var k = (e.pointerType === "mouse" && downX === null) ? 0.15 : 0.4;
          if (e.pointerType === "mouse" || downX !== null) {
            us.tgt += dx * k;
            vel = dx * k / Math.max(8, now - lastT) * 16;
          }
          if (downX !== null && Math.abs(e.clientX - downX) > 6) dragged = true;
        }
        lastX = e.clientX; lastT = now;
      });
      scene.addEventListener("pointerdown", function (e) { downX = lastX = e.clientX; lastT = performance.now(); dragged = false; vel = 0; });
      var release = function () {
        if (downX !== null) us.tgt += vel * 14;           /* a little momentum after a swipe */
        downX = null; if (!finePtr) lastX = null;
      };
      scene.addEventListener("pointerup", release);
      scene.addEventListener("pointercancel", release);
      scene.addEventListener("pointerleave", function () { release(); lastX = null; });
      scene.addEventListener("click", function (e) { if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false; } }, true);
      scene.addEventListener("dragstart", function (e) { e.preventDefault(); });
      /* It also rolls on its own, slowly, while it is on screen.
         It pauses while someone drags it and for a moment after. */
      var ringOn = false, lastTouch = 0;
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (en) { ringOn = en[0].isIntersecting; }).observe($(".ring-sec"));
      } else { ringOn = true; }
      ["pointerdown", "pointerup"].forEach(function (t) { scene.addEventListener(t, function () { lastTouch = performance.now(); }); });
      var AUTO = 6;                                       /* degrees per second: one full turn a minute */
      gsap.ticker.add(function (time, dt) {
        var moved = false;
        if (ringOn && downX === null && performance.now() - lastTouch > 1500) {
          var step = AUTO * Math.min(dt, 100) / 1000;
          us.tgt -= step; us.off -= step; moved = true;
        }
        var d = us.tgt - us.off;
        if (Math.abs(d) > 0.01) { us.off += d * 0.09; moved = true; }
        if (moved) applyRing();
      });
      gsap.from(".ring-scene", { opacity: 0, y: 120, scale: 0.9, duration: 1.6, ease: "expo.out", scrollTrigger: { trigger: ".ring-sec", start: "top 75%", once: true } });
      lineReveal($(".ring-head h2"), false);
    }

    /* ---- Wide images unfold towards you as they scroll in ---- */
    $$(".frame.unfold").forEach(function (fr) {
      var t = fr.closest(".film") || fr;
      gsap.fromTo(t, { rotationX: 24, scale: 0.86, transformPerspective: 1600, transformOrigin: "50% 100%" },
        { rotationX: 0, scale: 1, ease: "none", scrollTrigger: { trigger: t, start: "top bottom", end: "top 30%", scrub: true } });
    });

    /* ---- Portfolio: photos are dealt onto the table in 3D ---- */
    var gItems = $$(".g-item");
    if (gItems.length) {
      gsap.set(gItems, { opacity: 0 });
      var gBatch = ScrollTrigger.batch(gItems, {
        start: "top 92%", once: true,
        onEnter: function (els) {
          gsap.fromTo(els, { opacity: 0, rotationX: 38, y: 90, z: -160, transformPerspective: 1300, transformOrigin: "50% 0%" },
            { opacity: 1, rotationX: 0, y: 0, z: 0, duration: 1.3, ease: "expo.out", stagger: 0.09, overwrite: true });
        }
      });
      window.__galleryIntro = function () {
        gBatch.forEach(function (t) { t.kill(); });
        gsap.set(gItems, { opacity: 1, rotationX: 0, y: 0, z: 0 });
        window.__galleryIntro = null;
      };
    }
    if (window.__pendingFilter) { window.__pendingFilter(); }

    /* ---- Tilt + glare on cards (mouse only) ---- */
    if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
      $$("[data-tilt]").forEach(function (el) {
        var fr = $(".frame", el), glare = null;
        if (fr) { glare = document.createElement("span"); glare.className = "glare"; fr.appendChild(glare); }
        gsap.set(el, { transformPerspective: 1000 });
        var rx = gsap.quickTo(el, "rotationX", { duration: 0.7, ease: "power3" });
        var ry = gsap.quickTo(el, "rotationY", { duration: 0.7, ease: "power3" });
        var max = el.classList.contains("post-featured") ? 4 : 9;
        el.addEventListener("pointermove", function (e) {
          var r = el.getBoundingClientRect();
          var px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
          ry(px * max); rx(-py * max * 0.8);
          if (glare) { glare.style.setProperty("--gx", (px + 0.5) * 100 + "%"); glare.style.setProperty("--gy", (py + 0.5) * 100 + "%"); }
        });
        el.addEventListener("pointerleave", function () { rx(0); ry(0); });
      });
    }

    /* ---- Split hero (Services / About) ---- */
    var sh = $(".split-hero .media img");
    if (sh) intro.from(sh, { scale: 1.2, duration: 2.6, ease: "expo.out" }, 0);

    /* ---- CTA background drift ---- */
    $$(".cta .bg").forEach(function (bg) {
      gsap.fromTo(bg, { yPercent: -7 }, { yPercent: 7, ease: "none", scrollTrigger: { trigger: bg.parentNode, start: "top bottom", end: "bottom top", scrub: true } });
    });

    /* ---- Horizontal pinned gallery (desktop only) ---- */
    var mm = gsap.matchMedia();
    mm.add("(min-width: 901px)", function () {
      var sec = $(".hscroll");
      if (!sec) return;
      var track = $(".hscroll-track", sec);
      var bar = $(".hscroll-progress i", sec);
      var dist = function () { return Math.max(0, track.scrollWidth - window.innerWidth); };
      var tw = gsap.to(track, {
        x: function () { return -dist(); }, ease: "none",
        scrollTrigger: {
          trigger: sec, start: "top top", end: function () { return "+=" + dist(); },
          pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1,
          onUpdate: function (self) { if (bar) gsap.set(bar, { scaleX: self.progress }); }
        }
      });
      /* coverflow: cards turn to face you as they pass the centre */
      $$(".hcard", sec).forEach(function (card) {
        var fr = $(".frame", card);
        gsap.set(fr, { transformPerspective: 1100 });
        gsap.fromTo(fr, { rotationY: -34, z: -140 }, {
          keyframes: { rotationY: [-34, 0, 34], z: [-140, 0, -140] }, ease: "none",
          scrollTrigger: { trigger: card, containerAnimation: tw, start: "left right", end: "right left", scrub: true }
        });
      });
      $$(".hcard .frame img", sec).forEach(function (img) {
        gsap.fromTo(img, { scale: 1.25 }, {
          scale: 1, ease: "none",
          scrollTrigger: { trigger: img.parentNode, containerAnimation: tw, start: "left right", end: "right 60%", scrub: true }
        });
      });
    });

    /* ---- Custom cursor on images ---- */
    var cursor = $(".cursor");
    if (cursor && matchMedia("(hover: hover) and (pointer: fine)").matches) {
      var xTo = gsap.quickTo(cursor, "x", { duration: 0.55, ease: "power3" });
      var yTo = gsap.quickTo(cursor, "y", { duration: 0.55, ease: "power3" });
      window.addEventListener("pointermove", function (e) { xTo(e.clientX); yTo(e.clientY); }, { passive: true });
      $$("[data-cursor]").forEach(function (el) {
        el.addEventListener("pointerenter", function () {
          cursor.textContent = el.getAttribute("data-cursor");
          gsap.to(cursor, { scale: 1, opacity: 1, duration: 0.5, ease: "expo.out" });
        });
        el.addEventListener("pointerleave", function () { gsap.to(cursor, { scale: 0, opacity: 0, duration: 0.4, ease: "power2.in" }); });
      });
    }

    runCurtain();
    if (window.__scrollToGallery) {
      var target = $(".filters");
      setTimeout(function () {
        if (lenis) lenis.scrollTo(target, { offset: -110, duration: 1.6 });
        else target.scrollIntoView();
      }, firstVisit ? 2600 : 1100);
    }
  }

  /* Wait for the web fonts (so text splits on the right line breaks), max 1.5s */
  var fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  Promise.race([fontsReady, new Promise(function (r) { setTimeout(r, 1500); })]).then(initReveals);
  window.addEventListener("load", function () { ScrollTrigger.refresh(); });
})();

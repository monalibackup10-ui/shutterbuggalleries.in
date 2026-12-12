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

    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var f = btn.getAttribute("data-filter");
        filterBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
        var state = motion && window.Flip ? Flip.getState(items) : null;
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
        }
      });
    });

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
      if (motion) gsap.fromTo(lbImg, { opacity: 0, scale: 0.98 }, { opacity: 1, scale: 1, duration: 0.7, ease: "expo.out" });
    }
    function pad(n) { return (n < 10 ? "0" : "") + n; }
    function step(d) { idx = (idx + d + list.length) % list.length; render(); }

    items.forEach(function (it) {
      var b = $("button", it);
      b.addEventListener("click", function () {
        list = visibleButtons();
        idx = list.indexOf(b);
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
      /* the signature logo "writes" itself from left to right */
      tl.fromTo(".curtain-logo", { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "power2.inOut" })
        .to(".curtain .bar i", { scaleX: 1, duration: 1.0, ease: "power2.inOut" }, "-=1.1")
        .to(curtain, { yPercent: -100, duration: 1.15, ease: "expo.inOut" }, "+=.1")
        .add(function () { intro.play(); }, "-=.55");
    } else {
      gsap.set(".curtain-logo, .curtain .bar", { autoAlpha: 0 });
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
    gsap.set(".curtain-logo, .curtain .bar", { autoAlpha: 0 });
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
      yPercent: 110, duration: 1.3, ease: "expo.out", stagger: 0.09,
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

    /* ---- Home hero: slow cinematic settle + scroll-away ---- */
    var hero = $(".hero");
    if (hero) {
      intro.from(".hero-media img", { scale: 1.22, duration: 2.8, ease: "expo.out" }, 0);
      intro.from(".scroll-cue", { opacity: 0, duration: 1 }, 1);
      gsap.to(".hero-media", { yPercent: 22, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".hero-content", { yPercent: -18, opacity: 0, ease: "none", scrollTrigger: { trigger: hero, start: "35% top", end: "bottom top", scrub: true } });
    }

    /* ---- Split hero (Services / About) ---- */
    var sh = $(".split-hero .media img");
    if (sh) intro.from(sh, { scale: 1.2, duration: 2.6, ease: "expo.out" }, 0);

    /* ---- CTA background drift ---- */
    $$(".cta .bg").forEach(function (bg) {
      gsap.fromTo(bg, { yPercent: -7 }, { yPercent: 7, ease: "none", scrollTrigger: { trigger: bg.parentNode, start: "top bottom", end: "bottom top", scrub: true } });
    });

    /* ---- Footer brand word slides in ---- */
    var fl = $(".footer-logo");
    if (fl) gsap.fromTo(fl, { opacity: 0, y: 40 }, { opacity: 0.9, y: 0, duration: 1.4, ease: "power3.out", scrollTrigger: { trigger: fl, start: "top 95%", once: true } });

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
  }

  /* Wait for the web fonts (so text splits on the right line breaks), max 1.5s */
  var fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  Promise.race([fontsReady, new Promise(function (r) { setTimeout(r, 1500); })]).then(initReveals);
  window.addEventListener("load", function () { ScrollTrigger.refresh(); });
})();

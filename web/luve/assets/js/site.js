/* LÜVE · Yoga Retreats — site enhancements.
   Everything works without JS; this file only adds language switching,
   route tabs, tour filters, reveal motion and the email request handoff. */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} }
  };

  /* ------------------------------------------------------------------ header */
  var header = $(".site-header");
  var onScroll = function () {
    if (header) header.classList.toggle("scrolled", window.scrollY > 12);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* --------------------------------------------------------------- mobile menu */
  var menu = $(".mobile-menu");
  if (menu) {
    $$("a", menu).forEach(function (a) {
      a.addEventListener("click", function () { menu.open = false; });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.open) {
        menu.open = false;
        var s = $("summary", menu);
        if (s) s.focus();
      }
    });
  }

  /* ----------------------------------------------------------------- language */
  var langBtns = $$("[data-lang-btn]");
  var currentLang = "en";
  var formMsg = $("[data-form-msg]");
  var formMsgKey = "";

  function prepare(root) {
    $$("[data-it]", root).forEach(function (el) {
      if (el.children.length === 0 && !el.hasAttribute("data-en")) {
        el.setAttribute("data-en", el.textContent);
      }
    });
    $$("[data-it-ph]", root).forEach(function (el) {
      if (!el.hasAttribute("data-en-ph")) el.setAttribute("data-en-ph", el.getAttribute("placeholder") || "");
    });
    $$("[data-it-aria]", root).forEach(function (el) {
      if (!el.hasAttribute("data-en-aria")) el.setAttribute("data-en-aria", el.getAttribute("aria-label") || "");
    });
    $$("[data-it-alt]", root).forEach(function (el) {
      if (!el.hasAttribute("data-en-alt")) el.setAttribute("data-en-alt", el.getAttribute("alt") || "");
    });
    $$("[data-it-title]", root).forEach(function (el) {
      if (!el.hasAttribute("data-en-title")) el.setAttribute("data-en-title", el.textContent);
    });
    $$("[data-it-content]", root).forEach(function (el) {
      if (!el.hasAttribute("data-en-content")) el.setAttribute("data-en-content", el.getAttribute("content") || "");
    });
  }

  function swapText(root, lang) {
    $$("[data-en]", root).forEach(function (el) {
      if (el.children.length > 0) return;
      el.textContent = lang === "en" ? el.getAttribute("data-en") : el.getAttribute("data-it");
    });
    $$("[data-en-ph]", root).forEach(function (el) {
      el.setAttribute("placeholder", lang === "en" ? el.getAttribute("data-en-ph") : el.getAttribute("data-it-ph"));
    });
    $$("[data-en-aria]", root).forEach(function (el) {
      el.setAttribute("aria-label", lang === "en" ? el.getAttribute("data-en-aria") : el.getAttribute("data-it-aria"));
    });
    $$("[data-en-alt]", root).forEach(function (el) {
      el.setAttribute("alt", lang === "en" ? el.getAttribute("data-en-alt") : el.getAttribute("data-it-alt"));
    });
    $$("[data-en-title]", root).forEach(function (el) {
      el.textContent = lang === "en" ? el.getAttribute("data-en-title") : el.getAttribute("data-it-title");
    });
    $$("[data-en-content]", root).forEach(function (el) {
      el.setAttribute("content", lang === "en" ? el.getAttribute("data-en-content") : el.getAttribute("data-it-content"));
    });
  }

  var INBOX = "rasaayanmusic@gmail.com";
  function sentText() {
    if (currentLang === "en") {
      return "Your email app is opening with the request ready to send. If nothing opens, write to " + INBOX + ".";
    }
    return "La tua app di posta si sta aprendo con la richiesta pronta da inviare. Se non si apre, scrivi a " + INBOX + ".";
  }
  function applyFormMsg() {
    if (formMsg && formMsgKey) formMsg.textContent = sentText();
  }

  function setLang(lang, persist) {
    currentLang = lang === "it" ? "it" : "en";
    document.documentElement.lang = currentLang;
    swapText(document, currentLang);
    langBtns.forEach(function (b) {
      var on = b.getAttribute("data-lang-btn") === currentLang;
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.setAttribute("lang", b.getAttribute("data-lang-btn") === "en" ? "en" : "it");
    });
    applyFormMsg();
    if (persist !== false) store.set("luve-lang", currentLang);
  }

  prepare(document);
  langBtns.forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang-btn")); });
  });
  var params = new URLSearchParams(window.location.search);
  var initial = params.get("lang") || store.get("luve-lang") || "en";
  setLang(initial === "it" ? "it" : "en", false);

  /* -------------------------------------------------------------------- route */
  var tabs = $$("[role='tab'][data-stop]");
  var panels = $$("[data-panel]");
  function selectStop(index, focusTab) {
    if (!tabs.length) return;
    index = (index + tabs.length) % tabs.length;
    tabs.forEach(function (t, i) {
      var on = i === index;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
    });
    panels.forEach(function (p, i) { p.hidden = i !== index; });
    if (focusTab) tabs[index].focus();
  }
  if (tabs.length) {
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { selectStop(i); });
      t.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") { e.preventDefault(); selectStop(i + 1, true); }
        if (e.key === "ArrowLeft") { e.preventDefault(); selectStop(i - 1, true); }
        if (e.key === "Home") { e.preventDefault(); selectStop(0, true); }
        if (e.key === "End") { e.preventDefault(); selectStop(tabs.length - 1, true); }
      });
    });
    $$("[data-stop-prev]").forEach(function (b) {
      b.addEventListener("click", function () {
        var cur = tabs.findIndex(function (t) { return t.getAttribute("aria-selected") === "true"; });
        selectStop(cur - 1);
      });
    });
    $$("[data-stop-next]").forEach(function (b) {
      b.addEventListener("click", function () {
        var cur = tabs.findIndex(function (t) { return t.getAttribute("aria-selected") === "true"; });
        selectStop(cur + 1);
      });
    });
    selectStop(0);
  }

  /* ------------------------------------------------------------------ filters */
  var filterBtns = $$("[data-filter]");
  var filterCards = $$("[data-cat]");
  if (filterBtns.length && filterCards.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var f = btn.getAttribute("data-filter");
        filterBtns.forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
        filterCards.forEach(function (card) {
          var cats = (card.getAttribute("data-cat") || "").split(" ");
          card.hidden = !(f === "all" || cats.indexOf(f) !== -1);
        });
      });
    });
  }

  /* ------------------------------------------------------------------- reveal */
  var reveals = $$(".reveal");
  if (reveals.length) {
    if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { entry.target.classList.add("in"); io.unobserve(entry.target); }
        });
      }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
      reveals.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.96) { el.classList.add("in"); }
        else io.observe(el);
      });
    } else {
      reveals.forEach(function (el) { el.classList.add("in"); });
    }
  }

  /* --------------------------------------------------------------------- form */
  var form = $("[data-form]");
  if (form) {
    var journeyParam = params.get("journey");
    if (journeyParam && form.elements.journey) {
      var wanted = journeyParam.toLowerCase();
      Array.prototype.forEach.call(form.elements.journey.options, function (opt) {
        if (opt.value === wanted) form.elements.journey.value = wanted;
      });
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var name = (form.elements.name && form.elements.name.value || "").trim();
      var email = (form.elements.email && form.elements.email.value || "").trim();
      var msg = formMsg;
      if (!msg) { form.submit(); return; }
      var sel = form.elements.journey;
      var journey = sel && sel.options[sel.selectedIndex] ? sel.options[sel.selectedIndex].textContent : "";
      var note = (form.elements.message && form.elements.message.value || "").trim();
      var subject = "Brochure request — Lüve Yoga Retreats" + (journey ? " · " + journey : "");
      var lines = [
        currentLang === "en" ? "Hello Veronica," : "Ciao Veronica,",
        "",
        currentLang === "en" ? "I would like to receive the brochure for: " + journey : "Vorrei ricevere la brochure per: " + journey,
        "",
        (currentLang === "en" ? "Name: " : "Nome: ") + name,
        (currentLang === "en" ? "Email: " : "Email: ") + email
      ];
      if (note) lines.push("", (currentLang === "en" ? "A few words: " : "Due righe: ") + note);
      lines.push("", currentLang === "en" ? "Thank you," : "Grazie,", name);
      var href = "mailto:" + INBOX + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
      formMsgKey = "sent";
      applyFormMsg();
      msg.hidden = false;
      window.location.href = href;
    });
  }

  /* ------------------------------------------------- journey link prefill */
  $$("[data-journey]").forEach(function (a) {
    a.addEventListener("click", function () {
      if (!form || !form.elements.journey) return;
      var wanted = (a.getAttribute("data-journey") || "").toLowerCase();
      Array.prototype.forEach.call(form.elements.journey.options, function (opt) {
        if (opt.value === wanted) form.elements.journey.value = wanted;
      });
    });
  });

  /* --------------------------------------------------------------------- year */
  $$("[data-year]").forEach(function (el) { el.textContent = String(new Date().getFullYear()); });
})();

/* ==========================================================================
   Techno M Services — site script
   Navigation (hamburger + dropdowns) and the WhatsApp / email enquiry form.
   No dependencies.
   ========================================================================== */
(function () {
  "use strict";

  /* ---- Contact settings: change these in one place -------------------- */
  var CONTACT = {
    whatsapp: "27629173660",          // international format, no + or spaces
    email: "info@technom.co.za"
  };

  var DESKTOP = window.matchMedia("(min-width: 1081px)");

  /* ---- Header: transparent over the hero, solid once you scroll ------- */
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 24);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---- Mobile menu ---------------------------------------------------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  function setMenu(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
    if (!open) closeAllDropdowns();
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    // Leaving mobile width with the menu open: reset it.
    DESKTOP.addEventListener("change", function (e) { if (e.matches) setMenu(false); });
    // Tapping an in-page link inside the menu closes it.
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a") && !DESKTOP.matches) setMenu(false);
    });
  }

  /* ---- Dropdowns ------------------------------------------------------ */
  var items = Array.prototype.slice.call(document.querySelectorAll(".nav-item.has-dropdown"));

  function setDropdown(item, open) {
    item.classList.toggle("is-open", open);
    var btn = item.querySelector(".sub-toggle");
    if (btn) btn.setAttribute("aria-expanded", String(open));
  }

  function closeAllDropdowns(except) {
    items.forEach(function (item) { if (item !== except) setDropdown(item, false); });
  }

  items.forEach(function (item) {
    var btn = item.querySelector(".sub-toggle");
    if (!btn) return;
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var willOpen = !item.classList.contains("is-open");
      if (DESKTOP.matches) closeAllDropdowns(item);
      setDropdown(item, willOpen);
    });
    // Keyboard users tabbing out of a desktop dropdown close it.
    item.addEventListener("focusout", function (e) {
      if (DESKTOP.matches && !item.contains(e.relatedTarget)) setDropdown(item, false);
    });
    // Keep aria-expanded honest when a desktop dropdown opens on hover.
    item.addEventListener("mouseenter", function () { if (DESKTOP.matches) btn.setAttribute("aria-expanded", "true"); });
    item.addEventListener("mouseleave", function () {
      if (DESKTOP.matches && !item.classList.contains("is-open")) btn.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", function (e) {
    if (DESKTOP.matches && !e.target.closest(".nav-item.has-dropdown")) closeAllDropdowns();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var openItem = document.querySelector(".nav-item.is-open");
    if (openItem) {
      setDropdown(openItem, false);
      var b = openItem.querySelector(".sub-toggle");
      if (b) b.focus();
    } else if (nav && nav.classList.contains("is-open")) {
      setMenu(false);
      toggle.focus();
    }
  });

  /* ---- Back to top ---------------------------------------------------- */
  var toTop = document.querySelector(".to-top");
  if (toTop) {
    var toggleToTop = function () {
      toTop.classList.toggle("is-visible", window.scrollY > 600);
    };
    toggleToTop();
    window.addEventListener("scroll", toggleToTop, { passive: true });
    toTop.addEventListener("click", function () {
      var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      // Move keyboard focus back to the top of the page too
      var brand = document.querySelector(".brand");
      if (brand) brand.focus({ preventScroll: true });
    });
  }

  /* ---- Cookie notice -------------------------------------------------- */
  // Shown until the visitor clicks "Got it"; the choice is remembered in this browser.
  var COOKIE_KEY = "tms-cookie-notice";
  var notice = document.querySelector(".cookie-notice");
  var root = document.documentElement;

  function setNoticeOffset() {
    // Lift the floating buttons above the notice while it is showing
    var h = notice && !notice.hidden ? notice.offsetHeight : 0;
    root.style.setProperty("--cookie-h", h + "px");
  }

  if (notice) {
    var seen = false;
    try { seen = window.localStorage.getItem(COOKIE_KEY) === "ok"; } catch (e) { /* storage blocked */ }
    if (!seen) {
      notice.hidden = false;
      setNoticeOffset();
      window.addEventListener("resize", setNoticeOffset);
    }
    var okBtn = notice.querySelector("[data-cookie-ok]");
    if (okBtn) {
      okBtn.addEventListener("click", function () {
        try { window.localStorage.setItem(COOKIE_KEY, "ok"); } catch (e) { /* storage blocked */ }
        notice.hidden = true;
        setNoticeOffset();
      });
    }
  }

  /* ---- Footer year ---------------------------------------------------- */
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  /* ---- Enquiry form: send via WhatsApp or email ----------------------- */
  var form = document.getElementById("enquiry-form");
  if (!form) return;

  var status = form.querySelector(".form-status");

  // Pre-select the enquiry type from the URL, e.g. contact.html?type=quote#enquiry
  var params = new URLSearchParams(window.location.search);
  var typeParam = params.get("type");
  var typeSelect = form.querySelector("#f-type");
  if (typeParam && typeSelect) {
    var match = typeSelect.querySelector('option[data-key="' + typeParam + '"]');
    if (match) typeSelect.value = match.value;
  }
  var serviceParam = params.get("service");
  var serviceSelect = form.querySelector("#f-service");
  if (serviceParam && serviceSelect) {
    var sMatch = serviceSelect.querySelector('option[data-key="' + serviceParam + '"]');
    if (sMatch) serviceSelect.value = sMatch.value;
  }

  function showError(field, message) {
    var err = document.getElementById(field.id + "-error");
    field.setAttribute("aria-invalid", message ? "true" : "false");
    if (err) err.textContent = message || "";
  }

  function validate() {
    var ok = true;
    var first = null;
    var name = form.querySelector("#f-name");
    var phone = form.querySelector("#f-phone");
    var email = form.querySelector("#f-email");
    var message = form.querySelector("#f-message");

    [name, phone, email, message].forEach(function (f) { showError(f, ""); });

    if (!name.value.trim()) { showError(name, "Enter your name."); ok = false; first = first || name; }
    if (!phone.value.trim() && !email.value.trim()) {
      showError(phone, "Enter a phone number or an email address so we can reply.");
      ok = false; first = first || phone;
    }
    if (email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      showError(email, "Check the email address, for example name@company.co.za.");
      ok = false; first = first || email;
    }
    if (!message.value.trim()) { showError(message, "Tell us briefly what you need."); ok = false; first = first || message; }

    if (first) first.focus();
    return ok;
  }

  function buildMessage() {
    var val = function (id) { var el = form.querySelector(id); return el ? el.value.trim() : ""; };
    var lines = [
      "Enquiry type: " + val("#f-type"),
      "Service: " + (val("#f-service") || "Not specified"),
      "",
      "Name: " + val("#f-name")
    ];
    if (val("#f-company")) lines.push("Company / organisation: " + val("#f-company"));
    if (val("#f-phone")) lines.push("Phone: " + val("#f-phone"));
    if (val("#f-email")) lines.push("Email: " + val("#f-email"));
    if (val("#f-location")) lines.push("Site location: " + val("#f-location"));
    lines.push("", val("#f-message"));
    return lines.join("\n");
  }

  form.addEventListener("submit", function (e) { e.preventDefault(); });

  form.querySelectorAll("[data-send]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (!validate()) {
        status.textContent = "";
        return;
      }
      var body = buildMessage();
      var type = form.querySelector("#f-type").value;
      if (btn.getAttribute("data-send") === "whatsapp") {
        window.open("https://wa.me/" + CONTACT.whatsapp + "?text=" + encodeURIComponent("Hello Techno M Services,\n\n" + body), "_blank", "noopener");
        status.textContent = "WhatsApp has opened with your message. Press send in WhatsApp to deliver it.";
      } else {
        var subject = type + " — website enquiry";
        window.location.href = "mailto:" + CONTACT.email +
          "?subject=" + encodeURIComponent(subject) +
          "&body=" + encodeURIComponent(body);
        status.textContent = "Your email app has opened with your message. Press send to deliver it.";
      }
    });
  });
})();

/* Speaker page behaviour (replaces the original React app's JavaScript). */
(function () {
  // Header: solid background once the page is scrolled (same classes the original app used).
  var header = document.getElementById("site-header");
  var SCROLLED = ["bg-cream/95", "backdrop-blur-lg", "shadow-elegant", "py-3"];
  var TOP = ["bg-transparent", "py-5"];
  function onScroll() {
    var s = window.scrollY > 50;
    SCROLLED.forEach(function (c) { header.classList.toggle(c, s); });
    TOP.forEach(function (c) { header.classList.toggle(c, !s); });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu.
  var toggle = document.getElementById("menu-toggle");
  var menu = document.getElementById("mobile-menu");
  function setMenu(open) {
    menu.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    toggle.querySelector('[data-icon="open"]').style.display = open ? "none" : "";
    toggle.querySelector('[data-icon="close"]').style.display = open ? "" : "none";
  }
  toggle.addEventListener("click", function () { setMenu(menu.hidden); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });

  // Privacy Policy / Terms accordion.
  function setPanel(name, open) {
    var panel = document.getElementById("legal-" + name);
    var btn = document.querySelector('[data-legal-toggle="' + name + '"]');
    panel.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
    var chevron = btn.querySelector("svg");
    if (chevron) chevron.classList.toggle("rotate-180", open);
  }
  document.querySelectorAll("[data-legal-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var name = btn.getAttribute("data-legal-toggle");
      var open = document.getElementById("legal-" + name).hidden;
      ["privacy", "terms"].forEach(function (n) { setPanel(n, n === name && open); });
    });
  });
  document.querySelectorAll("[data-legal-open]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var name = btn.getAttribute("data-legal-open");
      ["privacy", "terms"].forEach(function (n) { setPanel(n, n === name); });
      document.getElementById("legal-section").scrollIntoView({ behavior: "smooth" });
    });
  });

  // Contact form -> Web3Forms (same access key as the main site's contact forms).
  var ACCESS_KEY = "360cad27-a3ce-42a4-a69d-c931200514a7";
  var form = document.getElementById("contact-form");
  var status = document.getElementById("form-status");
  var submit = form.querySelector('button[type="submit"]');
  function say(msg, ok) {
    status.textContent = msg;
    status.hidden = false;
    status.className = "font-sans text-sm mt-4 " + (ok ? "text-gold" : "text-cream");
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (form.elements.botcheck.checked) return; // spam bot filled the hidden field
    var data = new FormData(form);
    data.delete("botcheck");
    data.append("access_key", ACCESS_KEY);
    data.append("subject", "Speaking inquiry from " + (form.elements.name.value || "website"));
    data.append("from_name", "dryojnasahjain.me/speaker");
    submit.disabled = true;
    say("Sending…", true);
    fetch("https://api.web3forms.com/submit", { method: "POST", body: data })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (!res.success) throw new Error(res.message);
        form.reset();
        say("Message sent! Thank you for reaching out. Dr. Yojna will get back to you soon.", true);
      })
      .catch(function () { say("Sorry, your message could not be sent. Please email yojna.jain@gmail.com instead.", false); })
      .then(function () { submit.disabled = false; });
  });
})();

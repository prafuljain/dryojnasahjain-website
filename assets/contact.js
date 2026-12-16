/* Contact forms: send via Web3Forms instead of WordPress (static hosting has no server). */
(function () {
  var ACCESS_KEY = "360cad27-a3ce-42a4-a69d-c931200514a7"; // public key from web3forms.com, safe to ship in the page
  var ENDPOINT = "https://api.web3forms.com/submit";

  function show(el, on) { if (el) el.style.display = on ? "block" : "none"; }
  function validate(d) {
    if (!d.name) return "Name can't be empty!";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) return "Please enter a valid email address!";
    if (!d.subject) return "Subject can't be empty!";
    if (d.message.length < 3) return "Message too short! Must contain 3-2000 characters.";
    if (d.message.length > 2000) return "Message too long! Must contain 3-2000 characters.";
    return "";
  }

  // Capture phase: runs before the old plugin's jQuery handler and stops it posting to WordPress.
  document.addEventListener("submit", function (ev) {
    var form = ev.target;
    if (!form.classList || !form.classList.contains("sina-contact-form")) return;
    ev.preventDefault();
    ev.stopImmediatePropagation();

    var ok = form.querySelector(".sina-success-text"),
        err = form.querySelector(".sina-error-text"),
        busy = form.querySelector(".sina-process-text"),
        btn = form.querySelector("button[type=submit]");
    var val = function (s) { var el = form.querySelector(s); return el ? el.value.trim() : ""; };
    var data = {
      name: val(".sina-input-name"),
      email: val(".sina-input-email"),
      subject: val(".sina-input-subject"),
      message: val(".sina-input-message")
    };
    show(ok, false); show(err, false);

    var problem = validate(data);
    if (problem) { err.textContent = problem; show(err, true); return; }
    if (val(".sina-botcheck")) return; // honeypot filled: silently drop spam bots

    show(busy, true); btn.disabled = true;
    var body = new FormData(); // FormData = "simple" request, no CORS preflight
    body.append("access_key", ACCESS_KEY);
    body.append("subject", "Website contact: " + data.subject);
    body.append("from_name", "dryojnasahjain.me");
    body.append("name", data.name);
    body.append("email", data.email);
    body.append("message", data.message);
    body.append("page", location.pathname);
    fetch(ENDPOINT, { method: "POST", body: body })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (!res.success) throw new Error(res.message || "Sending failed");
        form.reset(); show(ok, true);
        setTimeout(function () { show(ok, false); }, 10000);
      })
      .catch(function () {
        err.textContent = "Sorry, your message could not be sent. Please try again later.";
        show(err, true);
      })
      .then(function () { show(busy, false); btn.disabled = false; });
  }, true);
})();

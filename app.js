// Inscription « Être averti » : envoi vers le formulaire Brevo, sans quitter la page.
// Cette URL est publique : elle correspond à l'action du formulaire Brevo
// « OREA Jewelry House – Coming Soon ».
var BREVO_FORM_URL = "https://85e8bce4.sibforms.com/serve/MUIFABP__pAEDato-1F4i5g0s-8C3AT59diRQtAKNlSVpWDbbwdOccoYC0OwH4CW-v3zq_sAd5UvEDy6VBkULQl-ABWX-Gn-tv7CQWSSBaHVBc6jOUtlKjKIZaTAliXkhPZRdiGnFEenYa00NuuC6j-fuiRTTtz1xmMK07emJqcCYuNAEbSFDm28pbWALWSEss5flOa4uPKUPuvjcw==";

(function () {
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  var form = document.querySelector("form.signup");
  if (!form) return;
  var msg = form.querySelector(".form-message");
  var btn = form.querySelector("button[type=submit]");
  var email = form.querySelector("input[name=EMAIL]");
  var consent = form.querySelector("input[name=OPT_IN]");
  var honeypot = form.querySelector("input[name=email_address_check]");

  function show(text, isError) {
    msg.textContent = text;
    msg.classList.toggle("is-error", !!isError);
  }

  function done() {
    form.classList.add("is-done");
    show("Merci ! Vous serez parmi les premiers informés du lancement.");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var value = email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      show("Merci d’indiquer une adresse email valide.", true);
      email.focus();
      return;
    }
    if (!consent.checked) {
      show("Merci de cocher la case d’accord pour recevoir nos emails.", true);
      consent.focus();
      return;
    }
    if (honeypot && honeypot.value) { done(); return; } // robot : on ne transmet rien
    if (!BREVO_FORM_URL) {
      show("Les inscriptions ouvrent très bientôt. Merci de réessayer un peu plus tard.", true);
      return;
    }
    email.value = value;
    btn.disabled = true;
    show("Envoi en cours…");

    // Brevo ne renvoie pas de réponse lisible depuis un autre site : on envoie et on confirme.
    fetch(BREVO_FORM_URL, { method: "POST", mode: "no-cors", body: new FormData(form) })
      .then(done)
      .catch(function () {
        btn.disabled = false;
        show("Un souci est survenu. Merci de réessayer dans un instant.", true);
      });
  });
})();

/* Perpetuo Advocacia — aviso de cookies e medição com consentimento (LGPD).
   O Google Analytics só é carregado depois do aceite do visitante. */
(function () {
  var KEY = "perpetuo-cookies";
  var GA_ID = "G-9V822BWY2Z";

  function loadAnalytics() {
    if (window.__gaLoaded) return;
    window.__gaLoaded = true;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag("js", new Date());
    gtag("config", GA_ID);
  }

  var choice = null;
  try { choice = localStorage.getItem(KEY); } catch (e) { /* sem armazenamento */ }

  if (choice === "aceito") { loadAnalytics(); return; }
  if (choice === "recusado") { return; }

  var bar = document.createElement("div");
  bar.className = "cookie-bar";
  bar.setAttribute("role", "region");
  bar.setAttribute("aria-label", "Aviso de cookies");
  bar.innerHTML =
    "<p>Usamos cookies de medição de audiência para entender quais artigos são mais lidos. " +
    "Eles só são ativados se você aceitar. Saiba mais na <a href=\"/privacidade/\">política de privacidade</a>.</p>" +
    "<div class=\"row\">" +
    "<button type=\"button\" class=\"accept\">Aceitar</button>" +
    "<button type=\"button\" class=\"decline\">Recusar</button>" +
    "</div>";
  document.body.appendChild(bar);

  function decide(value) {
    try { localStorage.setItem(KEY, value); } catch (e) { /* ignora */ }
    bar.remove();
    if (value === "aceito") loadAnalytics();
  }
  bar.querySelector(".accept").addEventListener("click", function () { decide("aceito"); });
  bar.querySelector(".decline").addEventListener("click", function () { decide("recusado"); });
})();

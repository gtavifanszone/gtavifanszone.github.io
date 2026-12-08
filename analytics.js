/* ==========================================================================
   GOOGLE ANALYTICS 4 · Preparado para integración futura
   - Para activarlo, pon tu ID ("G-XXXXXXXXXX") en js/config.js → gaId.
   - Mientras gaId esté vacío, este archivo no hace nada y no se muestra aviso de cookies.
   - Con gaId, aparece un aviso y GA solo se carga si el visitante pulsa "Aceptar".
   ========================================================================== */
(function () {
  "use strict";
  var id = (window.GTA_CONFIG || {}).gaId;
  if (!id || !/^G-[A-Z0-9]+$/i.test(id)) return;

  var KEY = "ga-consent";
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function load() {
    if (window.__gaLoaded) return;
    window.__gaLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", id, { anonymize_ip: true });
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
    document.head.appendChild(s);
  }

  var consent = get();
  if (consent === "granted") { load(); return; }
  if (consent === "denied") return;

  var banner = document.getElementById("cookieBanner");
  if (!banner) return;
  banner.hidden = false;
  document.getElementById("cookieAccept").addEventListener("click", function () { set("granted"); banner.hidden = true; load(); });
  document.getElementById("cookieReject").addEventListener("click", function () { set("denied"); banner.hidden = true; });
})();

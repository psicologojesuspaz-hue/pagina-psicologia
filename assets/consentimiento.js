/* Consentimiento de cookies: Google Analytics solo se carga si la persona acepta. */
(function () {
  var GA_ID = 'G-NZZGGDZ8GW';
  var KEY = 'consentimiento-cookies'; // 'aceptado' | 'rechazado'

  function leer() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function guardar(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function cargarAnalytics() {
    if (window.__gaCargado) return;
    window.__gaCargado = true;
    // Descarta eventos registrados antes de aceptar.
    window.dataLayer = [];
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }

  function estilos() {
    if (document.getElementById('cc-estilos')) return;
    var st = document.createElement('style');
    st.id = 'cc-estilos';
    st.textContent =
      '#cc-banner{position:fixed;left:16px;right:16px;bottom:16px;z-index:200;max-width:560px;margin:0 auto;' +
      'background:#FFFDF9;color:#20302B;border:1px solid #F4E1B8;border-radius:16px;padding:18px 20px;' +
      'box-shadow:0 12px 32px rgba(21,58,50,.18);font-family:"Work Sans",sans-serif;font-size:.88rem;line-height:1.5}' +
      '#cc-banner p{margin:0 0 12px}#cc-banner a{color:#1F7A62;text-decoration:underline}' +
      '#cc-banner .cc-btns{display:flex;gap:10px;flex-wrap:wrap}' +
      '#cc-banner button{font:inherit;font-weight:600;border-radius:30px;padding:9px 20px;cursor:pointer;border:1px solid #153A32}' +
      '#cc-banner .cc-si{background:#153A32;color:#FFFDF9}#cc-banner .cc-no{background:transparent;color:#153A32}';
    document.head.appendChild(st);
  }

  function mostrarBanner() {
    if (document.getElementById('cc-banner')) return;
    estilos();
    var d = document.createElement('div');
    d.id = 'cc-banner';
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-label', 'Preferencias de cookies');
    d.innerHTML =
      '<p>Este sitio usa cookies de Google Analytics para saber cuántas personas lo visitan y mejorar su contenido. ' +
      'No se usan para publicidad. Puedes aceptarlas o rechazarlas; el sitio funciona igual. ' +
      '<a href="/#privacidad">Política de privacidad</a></p>' +
      '<div class="cc-btns"><button type="button" class="cc-si">Aceptar</button>' +
      '<button type="button" class="cc-no">Rechazar</button></div>';
    document.body.appendChild(d);
    d.querySelector('.cc-si').addEventListener('click', function () {
      guardar('aceptado'); d.remove(); cargarAnalytics();
    });
    d.querySelector('.cc-no').addEventListener('click', function () {
      guardar('rechazado'); d.remove();
    });
  }

  // Permite reabrir el aviso desde el enlace "Configurar cookies".
  window.abrirConsentimientoCookies = function () {
    try { localStorage.removeItem(KEY); } catch (e) {}
    mostrarBanner();
  };

  function iniciar() {
    var v = leer();
    if (v === 'aceptado') cargarAnalytics();
    else if (v !== 'rechazado') mostrarBanner();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();

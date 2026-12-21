/* Mappa Google delle sedi e consenso ai cookie di Google Maps.
   La mappa si carica solo dopo il consenso (banner o pulsante nel riquadro). La scelta resta salvata solo nel browser
   (localStorage) per sei mesi; nella pagina Privacy si può cancellare. Senza JavaScript la mappa non si carica mai. */
(function () {
  var CHIAVE = 'consenso-mappa-google';
  var DURATA = 182 * 24 * 60 * 60 * 1000; // sei mesi

  function leggi() {
    try {
      var v = JSON.parse(localStorage.getItem(CHIAVE) || 'null');
      if (v && (v.scelta === 'si' || v.scelta === 'no') && Date.now() - v.data < DURATA) return v;
    } catch (e) { /* localStorage non disponibile o dato rovinato: nessuna scelta */ }
    return null;
  }

  function salva(scelta) {
    try { localStorage.setItem(CHIAVE, JSON.stringify({ scelta: scelta, data: Date.now() })); } catch (e) { /* niente */ }
  }

  function cancella() {
    try { localStorage.removeItem(CHIAVE); } catch (e) { /* niente */ }
  }

  var riquadro = document.querySelector('[data-mappa]');
  var banner = document.getElementById('banner-mappa'); // non "cookie": è già l'id del titolo Cookie in Privacy

  function caricaMappa() {
    if (!riquadro || riquadro.querySelector('iframe')) return;
    var f = document.createElement('iframe');
    f.src = riquadro.getAttribute('data-mappa');
    f.title = 'Mappa delle sedi: IRCCS Ospedale San Raffaele a Milano e Studio Medico Cringoli a Vimodrone';
    f.loading = 'lazy';
    f.setAttribute('allowfullscreen', '');
    riquadro.classList.add('caricata');
    riquadro.appendChild(f);
  }

  function chiudiBanner() {
    if (!banner) return;
    banner.hidden = true;
    document.body.classList.remove('con-banner');
  }

  function scegli(scelta) {
    salva(scelta);
    chiudiBanner();
    if (scelta === 'si') caricaMappa();
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-cookie]') : null;
    if (b) scegli(b.getAttribute('data-cookie'));
  });

  // Pagina con la mappa: con il consenso la carica subito, altrimenti mostra il banner (se la scelta non c'è ancora).
  if (riquadro) {
    var pulsanti = riquadro.querySelectorAll('[data-cookie]');
    for (var i = 0; i < pulsanti.length; i++) pulsanti[i].hidden = false;
    var scelta = leggi();
    if (scelta && scelta.scelta === 'si') {
      caricaMappa();
    } else if (!scelta && banner) {
      banner.hidden = false;
      document.body.classList.add('con-banner');
    }
  }

  // Pagina Privacy: mostra la scelta attuale e permette di cancellarla.
  var stato = document.querySelector('[data-cookie-stato]');
  var reset = document.querySelector('[data-cookie-reset]');
  function mostraStato() {
    if (!stato) return;
    var s = leggi();
    if (!s) {
      stato.textContent = 'Al momento non hai dato il consenso: la mappa non si carica.';
    } else {
      var d = new Date(s.data).toLocaleDateString('it-IT');
      stato.textContent = s.scelta === 'si'
        ? 'Hai accettato i cookie della mappa il ' + d + '.'
        : 'Hai rifiutato i cookie della mappa il ' + d + '.';
    }
    if (reset) reset.hidden = !s;
  }
  if (reset) {
    reset.addEventListener('click', function () {
      cancella();
      mostraStato();
    });
  }
  mostraStato();
})();

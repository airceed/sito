/* Assistente per le domande frequenti, con la pagina Contattami.
   Le risposte sono già scritte nella pagina (template #bot-dati): niente intelligenza artificiale,
   niente servizi esterni, niente cookie. Solo il modulo Contattami, se compilato, invia un messaggio. */
(function () {
  var bot = document.getElementById('bot');
  var dati = document.getElementById('bot-dati');
  if (!bot || !dati || !('content' in dati)) return;
  var apri = bot.querySelector('.bot-apri');
  var pan = bot.querySelector('.bot-pan');
  var log = bot.querySelector('.bot-log');
  var contatto = bot.querySelector('.bot-contatto');
  var chiudi = bot.querySelector('.bot-chiudi');
  var indietro = bot.querySelector('.bot-indietro');
  var scrivi = bot.querySelector('.bot-scrivi');
  var voci = Array.prototype.slice.call(dati.content.querySelectorAll('[data-q]'));
  var saluto = dati.content.querySelector('[data-saluto]');
  bot.hidden = false;

  function contenuto(sorgente) {
    var frammento = document.createDocumentFragment();
    Array.prototype.slice.call(sorgente.cloneNode(true).childNodes).forEach(function (n) {
      frammento.appendChild(n);
    });
    return frammento;
  }

  function fumetto(tipo, testo) {
    var d = document.createElement('div');
    d.className = 'msg ' + tipo;
    if (typeof testo === 'string') d.textContent = testo; else d.appendChild(testo);
    log.appendChild(d);
    return d;
  }

  function scelte(titolo) {
    var gruppo = document.createElement('div');
    gruppo.className = 'scelte';
    gruppo.setAttribute('role', 'group');
    gruppo.setAttribute('aria-label', titolo);
    var et = document.createElement('small');
    et.textContent = titolo;
    gruppo.appendChild(et);
    voci.forEach(function (v) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = v.getAttribute('data-q');
      if (v.getAttribute('data-azione') === 'contatto') {
        b.className = 'scrivi';
        b.addEventListener('click', mostraContatto);
      } else {
        b.addEventListener('click', function () { rispondi(v, gruppo); });
      }
      gruppo.appendChild(b);
    });
    log.appendChild(gruppo);
    return gruppo;
  }

  function rispondi(v, gruppo) {
    gruppo.parentNode.removeChild(gruppo);
    var domanda = fumetto('dom', v.getAttribute('data-q'));
    fumetto('risp', contenuto(v));
    var nuove = scelte('Altre domande');
    log.scrollTop = domanda.offsetTop - 12;
    nuove.querySelector('button').focus({ preventScroll: true });
  }

  function avvia() {
    if (!log.childElementCount) {
      fumetto('risp', contenuto(saluto));
      scelte('Scegli una domanda');
    }
  }

  function mostraContatto() {
    pan.classList.add('in-contatto');
    log.hidden = true;
    contatto.hidden = false;
    contatto.scrollTop = 0;
    var campo = contatto.querySelector('input:not([type="hidden"]):not([tabindex="-1"])');
    if (campo) campo.focus({ preventScroll: true });
  }

  function mostraDomande() {
    pan.classList.remove('in-contatto');
    contatto.hidden = true;
    log.hidden = false;
    var b = log.querySelector('.scelte:last-child button');
    if (b) b.focus({ preventScroll: true });
  }

  function apriPannello(conContatto) {
    pan.hidden = false;
    bot.classList.add('aperto');
    apri.setAttribute('aria-expanded', 'true');
    avvia();
    if (conContatto) mostraContatto(); else if (!log.hidden) mostraDomande(); else mostraContatto();
  }

  function chiudiPannello() {
    pan.hidden = true;
    bot.classList.remove('aperto');
    apri.setAttribute('aria-expanded', 'false');
    apri.focus();
  }

  apri.addEventListener('click', function () {
    if (pan.hidden) apriPannello(false); else chiudiPannello();
  });
  chiudi.addEventListener('click', chiudiPannello);
  indietro.addEventListener('click', mostraDomande);
  scrivi.addEventListener('click', mostraContatto);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !pan.hidden) chiudiPannello();
  });
  // I link "Contattami" del sito aprono la pagina Contattami dell'assistente.
  document.addEventListener('click', function (e) {
    var link = e.target.closest && e.target.closest('a[data-contatto]');
    if (!link) return;
    e.preventDefault();
    apriPannello(true);
  });
})();

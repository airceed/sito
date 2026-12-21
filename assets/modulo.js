/* Modulo Contattami: invia nome, telefono, email e richiesta all'app web Google Apps Script indicata in data-url,
   che li inoltra per email al dottore. Il sito non salva nulla. */
(function () {
  var TESTI = {
    invio: 'Invio in corso…',
    ok: 'Grazie! Il messaggio è stato inviato: ti risponderò appena possibile.',
    dati: 'Controlla i campi del modulo e riprova.',
    errore: 'Non è stato possibile inviare il messaggio. Riprova più tardi, oppure prenota direttamente una visita.',
    anteprima: 'Anteprima: il messaggio non è stato inviato. Sul sito pubblicato arriverà nella casella Gmail del dottore.'
  };

  document.addEventListener('submit', function (e) {
    var modulo = e.target;
    if (!modulo.matches || !modulo.matches('form[data-modulo]')) return;
    e.preventDefault();
    var esito = modulo.querySelector('.esito');
    var bottone = modulo.querySelector('button[type="submit"]');
    var url = modulo.getAttribute('data-url');
    if (!url) {
      esito.textContent = TESTI.anteprima;
      return;
    }
    var dati = new URLSearchParams(new FormData(modulo));
    dati.delete('pagina');
    bottone.disabled = true;
    esito.textContent = TESTI.invio;
    fetch(url, { method: 'POST', body: dati })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (j.esito === 'ok') {
          modulo.reset();
          modulo.classList.add('inviato');
          esito.textContent = TESTI.ok;
        } else {
          esito.textContent = j.esito === 'dati' ? TESTI.dati : TESTI.errore;
        }
      })
      .catch(function () { esito.textContent = TESTI.errore; })
      .then(function () { bottone.disabled = false; });
  });
})();

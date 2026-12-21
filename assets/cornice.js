// Impedisce che il sito venga mostrato dentro la cornice (iframe) di un altro sito, per esempio in una pagina
// truffaldina che invita a cliccare (clickjacking). GitHub Pages non permette di inviare l'intestazione che lo vieta,
// quindi lo fa questo script, caricato in cima a ogni pagina pubblica (non nell'anteprima, che sta in una cornice).
(function () {
  if (window.top === window.self) return;
  // Dentro una cornice: la pagina si nasconde e prova ad aprirsi da sola nella finestra.
  document.documentElement.style.visibility = 'hidden';
  try { window.top.location.replace(window.location.href); } catch (e) { /* se il browser lo impedisce, resta nascosta */ }
})();

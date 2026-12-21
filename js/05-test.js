// Traccia 05 · Tutti i test superati?
// La consegna è nel README, alla voce "05 · Tutti i test superati?".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const esitiTest = [true, true, false, true];
const secondoEsitiTest = [true, true, true];

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio: Sapere se tutti i test sono superati
  Metodo: every
  Restituisce: True o false

  STEPS
  1 - Prendo gli esiti dei test
  2 - Controllo se tutti sono true, e al primo false la risposta è no
  3 - Metto la risposta in tuttiSuperati
  4 - Poi mi chiedo il contrario: c'è almeno un test fallito ?
*/

// # Il tuo codice
const tuttiSuperati = esitiTest.every((esito) => esito === true);

const secondoTuttiSuperati = secondoEsitiTest.every((esito) => esito === true);

const primaRicercaTestFallito = esitiTest.some((esito) => esito === false);

const secondaRicercaTestFallito = secondoEsitiTest.some((esito) => esito === false);

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"
console.log(tuttiSuperati);

console.log(secondoTuttiSuperati);

console.log(primaRicercaTestFallito);

console.log (secondaRicercaTestFallito);

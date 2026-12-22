// Traccia 07 · Da trentesimi a decimi
// La consegna è nel README, alla voce "07 · Da trentesimi a decimi".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const votiTrentesimi = [18, 24, 27, 30, 21];

const nuoviVotiTrentesimi = [15, 3];

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio: Ottenere un nuovo array: votiDecimi
  Metodo: map
  Restituisce: un nuovo array, lungo uguale

  STEPS
  1 - Prendo i voti in trentesimi
  2 - Trasformo ogni voto in decimi
  3 - Scrivo i voti trasformati nell'array nuovo votiDecimi
*/

// # Il tuo codice
const votiDecimi = votiTrentesimi.map((voto) => voto / 30 * 10);

const nuoviVotiDecimi = nuoviVotiTrentesimi.map((voto) => voto / 30 * 10);

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"
console.log(votiDecimi);
console.log(nuoviVotiDecimi);
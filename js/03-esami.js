// Traccia 03 · Il primo esame non superato
// La consegna è nel README, alla voce "03 · Il primo esame non superato".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const votiEsami = [24, 28, 17, 30, 15];
const votiEsamiSuperati = [27, 30, 22];
const votiEsamiDifficili = [18, 17];
/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio: Trovare il primo voto sotto il 18
  Metodo: find
  Restituisce: un solo elemento, oppure undefined

  STEPS
  1 - Prendo i voti del libretto
  2 - Controllo ogni voto e mi fermo al primo sotto il 18
  3 - Lo metto in primoEsameNonSuperato
*/

// # Il tuo codice

const primoEsameNonSuperato = votiEsami.find((voto) => voto < 18);
const primoEsameNonSuperatoSecondoLibretto = votiEsamiSuperati.find((voto) => voto < 18);
const primoEsameNonSuperatoDifficile = votiEsamiDifficili.find((voto) => voto < 18);

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"
console.log(primoEsameNonSuperato);
console.log(primoEsameNonSuperatoSecondoLibretto);
console.log(primoEsameNonSuperatoDifficile);
// Traccia 06 · Sotto zero
// La consegna è nel README, alla voce "06 · Sotto zero".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const temperatureMedie = [3.5, 1.2, -0.8, 2.1, 4, -2.3, 0.5];

const temperatureMedieSecondaSettimana = [5, 7.2, 3, 0];

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio: Sapere se c'è almeno un giorno sotto zero
  Metodo: some
  Restituisce: true/false

  Seconda domanda
  Voglio: Contare i giorni in cui la temperatura è sotto zero
  Metodo: filter
  Restituisce: un array nuovo, più corto (anche vuoto)

  STEPS
  1 - Mi segno le temperatura della settimana 
  2 - Contollo in quali giorni la temperatura è sotto zero
  3 - Rispondo si o no: se c'è stato almeno un giorno con la temperatura sotto zero
  4 - Tengo soltanto le temperature sotto zero e le metto in un nuovo array
  5 - Conto quanti sono 
*/

// # Il tuo codice
const almenoUnGiornoSottoZero = temperatureMedie.some((temperatura) => temperatura < 0);

const elencoGiorniSottoZero = temperatureMedie.filter((temperatura) => temperatura < 0);

const quantiGiorniSottoZero = elencoGiorniSottoZero.length;

const almenoUnGiornoSottoZeroSecondaSettimana = temperatureMedieSecondaSettimana.some((temperatura) => temperatura < 0);

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"
console.log(almenoUnGiornoSottoZero);
console.log(quantiGiorniSottoZero);
console.log(almenoUnGiornoSottoZeroSecondaSettimana);

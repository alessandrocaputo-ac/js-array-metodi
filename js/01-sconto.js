// Traccia 01 · Lo sconto del 20%
// La consegna è nel README, alla voce "01 · Lo sconto del 20%".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const prezziOriginali = [10, 25, 4.5, 80, 12];

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio: un array nuovo (prezziScontati), con ogni prezzo scontato del 20% rispetto al prezzo originale.
  Metodo: map
  Restituisce: un nuovo array con i prezzi scontati del 20%

  STEPS
  1 - Mi prendo i prezzi originali
  2 - Calcolo il prezzo scontato del 20% per ogni prezzo originale
  3 - Scrivo il prezzo scontato in un nuovo array
*/

// # Il tuo codice
const prezziScontati = prezziOriginali.map((prezzo)=> prezzo - prezzo * 20 / 100);

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"
console.log(prezziScontati);
console.log(prezziOriginali);
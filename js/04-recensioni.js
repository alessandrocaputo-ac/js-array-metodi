// Traccia 04 · Le recensioni migliori
// La consegna è nel README, alla voce "04 · Le recensioni migliori".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const stelleRecensioni = [5, 3, 4, 5, 2, 5, 1, 4];

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio: Trovare tutte le recensioni con almeno 4 stelle. E successivamente quelle che hanno più di 4 stelle
  Metodo: filter
  Restituisce: un nuovo array, più corto (anche vuoto)

  STEPS
  1 - Prendo tutte le recensioni ricevute
  2 - Tengo quelle con almeno 4 stelle e le metto in un nuovo array
  3 - Conto quante sono
  4 - Stampo il messaggio con il numero di recensioni
  5 - Rifaccio lo stesso con le recensioni con più di 4 stelle
*/ 

// # Il tuo codice
const recensioniConAlmenoQuattroStelle = stelleRecensioni.filter((recensione) => recensione >= 4);
const conteggioRecensioniConAlmenoQuattroStelle = recensioniConAlmenoQuattroStelle.length;

const recensioniMaggioriDiQuattroStelle = stelleRecensioni.filter((recensione) => recensione > 4);

const recensioniMaggioriDiCinqueStelle = stelleRecensioni.filter((recensione) => recensione > 5);

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"
console.log(recensioniConAlmenoQuattroStelle);
console.log(`Recensioni da 4 stelle in su: ${conteggioRecensioniConAlmenoQuattroStelle}`);
console.log(recensioniMaggioriDiQuattroStelle);
console.log(recensioniMaggioriDiCinqueStelle);
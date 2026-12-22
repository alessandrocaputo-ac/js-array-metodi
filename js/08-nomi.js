// Traccia 08 · Nomi da 3 a 5 lettere
// La consegna è nel README, alla voce "08 · Nomi da 3 a 5 lettere".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const nomiIscritti = ['Al', 'Ugo', 'Marta', 'Federico', 'Lia', 'Giovanni', 'Elena', 'Bo'];

const nomiNuoviIscritti = ['Anna', 'Bea', 'Massimo'];

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio: ottenere l'array contenente soltanto i nomi lunghi da 3 a 5 lettere
  Metodo: filter
  Restituisce: un nuovo array, più corto (anche vuoto)

  STEPS
  1 - prendo la lista degli iscritti
  2 - controllo se ogni nome è lungo da 3 a 5 lettere
  3 - metto i nomi ce passano nell'array nuovo nomiPerIlBadge
*/

// # Il tuo codice
const nomiPerIlBadge = nomiIscritti.filter((nome) => nome.length >= 3 && nome.length <= 5);

const nuoviNomiPerIlBadge = nomiNuoviIscritti.filter((nome) => nome.length >= 3 && nome.length <= 5);



// # Le prove: una riga di console.log per ogni caso di "Come verifichi"
console.log(nomiPerIlBadge);
console.log(nuoviNomiPerIlBadge);

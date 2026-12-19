// Traccia 02 · I consumi di casa
// La consegna è nel README, alla voce "02 · I consumi di casa".

// # I dati: sono già pronti, non cambiarli. Per le altre prove di "Come verifichi" aggiungi un array sotto.
const consumiKwh = [8.2, 12.5, 15.1, 9.8, 22.4, 7.3, 18.9];
const sogliaAllarme = 15;

/*
  QUALE METODO? (una risposta per ogni domanda della traccia)
  Voglio: per ogni giorno voglio stampare in console il consumo; se supera la soglia, lo stampo con console.warn e aggiungo "consumo alto!"
  Metodo: forEach
  Restituisce: niente

  STEPS
  1 - Mi segno i consumi effettivi dei kWh
  2 - Controllo se il consumo di ogni giorno supera la soglia allarme
  3 - Se il consumo effettivo supera la soglia allarme stampo in console `consumo alto` dopo i kWh consumati, altrimenti scrivo soltanto i kWh consumati
*/

// # Il tuo codice
consumiKwh.forEach((consumo, indice)=> {
  if (consumo > sogliaAllarme) {
    console.warn (`Giorno ${indice + 1}: ${consumo} kWh, consumo alto!`)
  }else {
console.log(`Giorno ${indice + 1}: ${consumo} kWh`)
    }
})

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"


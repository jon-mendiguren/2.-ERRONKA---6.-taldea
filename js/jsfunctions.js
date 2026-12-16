function kalkulatuPrezioa() {
var plana
var hilabeteak
var prezioa

plana = prompt("Ezarri zure plana (1, 2, 3 edo 4):");
hilabeteak = prompt("Ezarri nahi diren hilabeteak: ");

if (hilabeteak <= 0) {
  alert("Ezinezkoa da hilabete negatibo edo zero bat izatea. Mesedez, sartu zenbaki positibo bat.");
} 

if (plana == 1) {
  prezioa = 5;
} else if (plana == 2) {
  prezioa = 12;
} else if (plana == 3) {
  prezioa = 10;
} else if (plana == 4) {
  prezioa = 20;
} else {
  alert("Plan hori ez da baliozko aukera. Mesedez, aukeratu 1etik 4ra bitarteko zenbaki bat.");
}

var totala = prezioa * hilabeteak;
alert("Zure planaren prezioa: " + totala + "€ izango da.");
}
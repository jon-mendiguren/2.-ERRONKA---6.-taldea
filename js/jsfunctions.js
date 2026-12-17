// Harpidetza-planak kalkulatzeko
function kalkulatuPrezioa() {
// Aldagaiak
var plana
var hilabeteak
var prezioa

// Erabiltzaileari datuak eskatzeko
plana = prompt("Ezarri zure plana (1, 2, 3 edo 4):");
hilabeteak = prompt("Ezarri nahi diren hilabeteak: ");

// Hilabete kopurua egiaztatu (zeroa eta negatiboak ezin dira jarri)
if (hilabeteak <= 0) {
  alert("Ezinezkoa da hilabete negatibo edo zero bat izatea. Mesedez, sartu zenbaki positibo bat.");
} 

// Aukeratutako plana
if (plana == 1) {
  prezioa = 5;
} else if (plana == 2) {
  prezioa = 10;
} else if (plana == 3) {
  prezioa = 15;
} else if (plana == 4) {
  prezioa = 20;
} else {
  // Plana ez bada 1etik 4ra bitartekoa, errorea emango du
  alert("Plan hori ez da baliozko aukera. Mesedez, aukeratu 1etik 4ra bitarteko zenbaki bat.");
}

// Prezio totala kalkulatu eta emaitza erakutsi
var totala = prezioa * hilabeteak;
alert("Zure planaren prezioa: " + totala + "€ izango da.");
}
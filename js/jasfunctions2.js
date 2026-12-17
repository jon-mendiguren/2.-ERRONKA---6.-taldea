// Film baten alokairuaren prezioa kalkulatzeko funtzioa
function filmaAlokatu() {
  // Aldagaiak 
  var x;
  var totala;

  // Erabiltzaileari alokairu egun kopurua eskatu
  x = Number(prompt("Sartu filmaren alokairu egun kopurua:"));

  // Sartutako balioa zenbaki oso positiboa dela egiaztatu
  if (!Number.isInteger(x) || x <= 0) {
    alert("Mesedez, sartu zenbaki oso positibo bat");
    return;
  }

  // Filmaren alokairuaren prezio totala kalkulatu
  totala = (x * x) + x + 2;
  alert("Filmaren alokairuaren prezioa: " + totala + "€ izango da");
}

// Telesail baten alokairuaren prezioa kalkulatzeko funtzioa
function telesailaAlokatu() {
  // Aldagaiak
  var x;
  var totala;

  // Erabiltzaileari alokairu egun kopurua eskatu
  x = Number(prompt("Sartu telesailaren alokairu egun kopurua:"));

  // Sartutako balioa zenbaki oso positiboa dela egiaztatu
  if (!Number.isInteger(x) || x <= 0) {
    alert("Mesedez, sartu zenbaki oso positibo bat.");
    return;
  }

  // Telesailaren alokairuaren prezio totala kalkulatu
  totala = x + 2;
  alert("Telesailaren alokairuaren prezioa: " + totala + "€ izango da.");
}
function filmaAlokatu() {
  var x;
  var totala;

  x = Number(prompt("Sartu filmaren alokairu egun kopurua:"));

  if (!Number.isInteger(x) || x <= 0) {
    alert("Mesedez, sartu zenbaki oso positibo bat.");
    return;
  }

  totala = (x * x) + x + 2;
  alert("Filmaren alokairuaren prezioa: " + totala + "€ izango da.");
}

function telesailaAlokatu() {
  var x;
  var totala;

  x = Number(prompt("Sartu telesailaren alokairu egun kopurua:"));

  if (!Number.isInteger(x) || x <= 0) {
    alert("Mesedez, sartu zenbaki oso positibo bat.");
    return;
  }
  
  totala = x + 2;
  alert("Telesailaren alokairuaren prezioa: " + totala + "€ izango da.");
}
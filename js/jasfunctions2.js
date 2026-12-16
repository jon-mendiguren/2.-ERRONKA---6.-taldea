function filmaAlokatu() {
  var x;
  var totala;

  x = Number(prompt("Sartu filmaren alokairu egun kopurua:"));

    if (x <= 0) {
    alert("Ezinezkoa da egun negatibo edo zero bat izatea. Mesedez, sartu zenbaki positibo bat.");
    return;
  }

  totala = (x * x) + x + 2;
  alert("Filmaren alokairuaren prezioa: " + totala + "€ izango da.");
}

function telesailaAlokatu() {
  var x;
  var totala;

  x = Number(prompt("Sartu telesailaren alokairu egun kopurua:"));

    if (x <= 0) {
    alert("Ezinezkoa da egun negatibo edo zero bat izatea. Mesedez, sartu zenbaki positibo bat.");
    return;
  }

  totala = x + 2;
  alert("Telesailaren alokairuaren prezioa: " + totala + "€ izango da.");
}
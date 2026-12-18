---
layout: page
title: Markatze Lengoaiak
---

# Web Orriaren Garapena - Proiektuaren Dokumentazioa

## 1. Weborriaren Garapena

Proiektu honetan **UDG PLATFORM** streaming-plataformaren webgunea garatu dugu **HTML**, **CSS** eta **JavaScript** erabiliz, inolako framework edo liburutegi gehigarririk gabe. Webguneak 5 HTML orri, estilo-orri zentral bat (`css/style.css`) eta bi JavaScript fitxategi (`js/jsfunctions.js` eta `js/jasfunctions2.js`) ditu.

![udgplatform](../imgdoc/markatze/udgwebarg.png)

---

## 2. Visual Studio Code

### 2.1. HTML

HTML5 erabili dugu orri guztien egitura semantikoa eta edukia definitzeko. Erabilitako elementu eta atributu nagusiak:

- **Estilo-orria lotzeko:** `<link rel="stylesheet" href="css/style.css">`.
- **Script-ak lotzeko:** `<script src="js/jsfunctions.js"></script>` eta `<script src="js/jasfunctions2.js"></script>`.
- **Egitura semantikoa:** `<header>`, `<nav>`, `<main>` eta `<footer>`.
- **Izenburuak:** `<h1>` (izenburu nagusia), `<h2>` (atalen izenburuak) eta `<h3>` (txartelen eta azpiatalen izenburuak).
- **Nabigazioa:** `<ul>`, `<li>` eta `<a>` elementuak 5 orrien artean nabigatzeko (`index.html`, `orria1.html`, `orria2.html`, `orria3.html`, `orria4.html`).
- **Taula eta zerrendak:** `<table>`, `<tr>`, `<th>` eta `<td>` harpidetza-planak erakusteko (`orria4.html`), eta `<ul>` zerrenda harpidetzaren abantailak zehazteko.
- **Irudiak:** `<img>` elementua film, telesail eta atal guztien irudiak txertatzeko, `alt` atributuarekin.
- **Klaseak:** `class` atributua elementuei estilo bateratua emateko (`.flex-edukiontzia`, `.kutxa`, `.botoia`).
![taula](../imgdoc/markatze/htmlkodigoa.png)
---

### 2.2. CSS

CSS erabili dugu webgunearen itxura, koloreak, ertzak eta malgutasuna definitzeko.

**Erabilitako propietate nagusiak:**

- **Testua eta itxura:** `font-family`, `text-align`, `text-decoration`, `color`, `background-color`.
- **Kutxa-eredua:** `margin`, `padding`, `width`, `border`, `box-sizing`.
- **Zerrendak:** `list-style`, `list-style-position`, `padding-left`.
- **Diseinua eta Flexbox:** `display`, `flex-wrap`, `justify-content`, `gap`.

**Selektoreak:**

1. **Etiketa-selektoreak:** `body`, `header`, `nav ul`, `nav li`, `nav a`, `table, th, td`, `footer`, `footer a`.
2. **Klase-selektoreak:** `.flex-edukiontzia`, `.kutxa`, `.botoia`, `.kutxa ul`.
3. **Pseudo-klaseak:** `footer a:hover`, esteken gainean sagua jartzean efektu bisuala sortzeko.
![taula](../imgdoc/markatze/csskodigoa.png)
---

### 2.3. Flexbox

Elementuak pantailan modu ordenatu eta malguan antolatzeko **Flexbox** erabili dugu:

- **`nav ul`:** `display: flex` nabigazio-menuko estekak horizontalean kokatzeko.
- **`.flex-edukiontzia`:** `display: flex`, `flex-wrap: wrap`, `justify-content: space-around` eta `gap: 20px`, edukien kutxak lerroetan banatzeko eta pantaila txikitzean automatikoki beheko lerrora jaisteko.
- **`.kutxa`:** `width: 45%` (edo % unitate erlatiboak) eta `box-sizing: border-box`, padding-ak eta ertzak zabaleraren barruan kontatzeko eta kutxak behar bezala lerrokatzeko.
![taula](../imgdoc/markatze/flexkodigoa.png)
---

### 2.4. JavaScript

Webgunearen interaktibitatea eta kalkuluak egiteko **JavaScript** erabili dugu bi fitxategi bereizitan, komentarioekin (`//`) dokumentatuta:

- **`js/jsfunctions.js` (`kalkulatuPrezioa()`):** `orria4.html`-n erabiltzen da. `prompt()` bidez aukeratutako harpidetza-plana (`1`–`4`) eta hilabete kopurua eskatzen ditu, balioak zuzenak direla egiaztatzen du (`if` eta `return;`), prezio totala kalkulatzen du eta `alert()` bidez erakusten du.
- **`js/jasfunctions2.js` (`filmaAlokatu()` eta `telesailaAlokatu()`):** `orria1.html` eta `orria2.html`-n erabiltzen dira. Egun kopurua zenbaki oso positiboa dela egiaztatzen dute (`Number.isInteger()`), alokairuaren prezioa kalkulatzen dute eta emaitza `alert()` bidez erakusten dute.
![taula](../imgdoc/markatze/jskodigoa.png)
---

### 2.5. Fitxategien Antolaketa

![taula](../imgdoc/markatze/taulaweb.png)
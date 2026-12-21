---
layout: page
title: Sareak
---
# Sareak - 2. Erronka: Dokumentazioa

## 1. Sarearen IP banaketa

![Sarearen eta routerren eskema](../imgdoc/sareak/ipkalkulua.png)

**-Web zerbitzaria (ISARD) gelako sarean joango da "192.168.70.104" IP-arekin.**

**Gero, Windows-Serverra eta bere bezeorak IT Sarean joango dira (R1 SAREAN)**

**Windows-Serverran IP-a:"192.168.53.10"**

**Hiru bezeroak:**

**Lehen bezeroa:"192.168.53.21"**

**Bigarren bezeroa:"192.168.53.22"**

**Hirugarren bezeroa:"192.168.53.23"**


## Laburpena

| Sarea | Ekipoak | Formula | Maskara | Hasiera | Amaiera |
| :--- | :---: | :---: | :--- | :--- | :--- |
| IT sarea | 100 | 2^7 | `255.255.255.128` (`/25`) | `192.168.53.0/25` | `192.168.53.127/25` |
| Bezeroen sarea | 20 | 2^5 | `255.255.255.224` (`/27`) | `192.168.53.128/27` | `192.168.53.159/27` |
| Inprimagailuen sarea | 10 | 2^4 | `255.255.255.240` (`/28`) | `192.168.53.160/28` | `192.168.53.175/28` |

---

## 1.5 Sarearen planifikazio eskema 

Ondoren, sarearen eta routerren eskema orokorra diseinatu dugu. Eskema honetan, sare eta router bakoitzari dagozkion IP helbideak eta *Gateway*-ak zehaztu ditugu, baita zein routerrek izango duen NAT aktibatuta (**R3 - MikroTik**) eta zeintzuk funtzionatuko duten NAT gabe (**R2 eta R1 - Linksys**).

![Sarearen eta routerren eskema](../imgdoc/sareak/planifikaziosarea.png)

---

## 2. R3 Routerraren konfigurazioa (MikroTik)

Lehenik eta behin, **R3** routerra (**MikroTik**) konfiguratu dugu, bera izango baita gelako sarera (`192.168.70.0/24`) eta kanpora irteera ematen duen router nagusia.

![MikroTik routerboard](../imgdoc/sareak/mikrotiki.png)

Konfigurazioa modu erraz eta bisualean egiteko, **WinBox** programa instalatu eta erabili dugu.

![WinBox deskarga](../imgdoc/sareak/winboxdescarga.png)

### 2.1. Helbideak (`IP > Addresses`)
WinBox barruan, `IP > Addresses` atalera sartu gara WAN eta LAN interfazeen IP helbideak ezartzeko:
* **WAN (`ether1`):** `192.168.70.54/24` (Sarea: `192.168.70.0`)
* **LAN (`bridgeLocal`):** `192.168.53.174/28` (Sarea: `192.168.53.160`)

![MikroTik Addresses](../imgdoc/sareak/addresses.png)

### 2.2. Ibilbideak (`IP > Routes`)
Ondoren, `IP > Routes` atalean hiru ruta estatiko konfiguratu ditugu:
1. **Defektuzko ruta (`0.0.0.0/0`):** Gelako routerrera (`192.168.70.254` - `ether1`) kanpoko sarera irteera izateko.

![MikroTik defektuzko ruta](../imgdoc/sareak/rutadefault.png)

2. **R1 sarera ruta (`192.168.53.0/25`):** Hurrengo salto gisa R2-ren WAN IP-a (`192.168.53.162`) jarriz.

![MikroTik R1 ruta](../imgdoc/sareak/rutar1.png)

3. **R2 sarera ruta (`192.168.53.128/27`):** Hurrengo salto gisa R2-ren WAN IP-a (`192.168.53.162`) jarriz.

![MikroTik R2 ruta](../imgdoc/sareak/rutar2.png)

### 2.3. DNS konfigurazioa (`IP > DNS`)
Ondoren, DNS zerbitzariak konfiguratu ditugu `IP > DNS` atalean: `8.8.8.8` eta `1.1.1.1` jarri ditugu, eta **Allow Remote Requests** laukitxoa markatu dugu barneko ekipoek routerrari DNS eskaerak egin ahal izateko.

![MikroTik DNS](../imgdoc/sareak/dns.png)

### 2.4. NAT konfigurazioa (`IP > Firewall > NAT`)
Erronkak eskatzen duen bezala, **MikroTik (R3)** da NAT egingo duen router bakarra (gelako sarearekin konektatzeko). Horretarako, `srcnat` arau bat sortu dugu irteera interfaze bezala `ether1` (WAN) aukeratuz eta **Action** atalean `masquerade` jarriz.

![MikroTik NAT General](../imgdoc/sareak/natgeneral.png)
![MikroTik NAT Action](../imgdoc/sareak/nataction.png)

---

## 3. R2 Routerraren konfigurazioa (Linksys DD-WRT)

Bigarren routerra (**R2**) konfiguratzeko, DD-WRT firmwarea duen Linksys bat erabili dugu.

![MikroTik NAT Action](../imgdoc/sareak/linksys2.jpg)

### 3.1. LAN, WAN eta DHCP (`Setup > Basic Setup`)
Lehenik eta behin LAN-a konfiguratu dugu (`192.168.53.158/27`). Ondoren, konfigurazioarekin jarraitzeko, ordenagailuari IP estatikoa jarri diogu sare berberean (`IP: 192.168.53.150`, `Maskara: 255.255.255.224`, `Gateway: 192.168.53.158`, `DNS: 8.8.8.8`).

Azkenik, WAN interfazea estatikoki konfiguratu dugu (`192.168.53.162/28`, Gateway: `192.168.53.174`) eta **DHCP Server** aukera `Disable`-n utzi dugu.

![R2 Basic Setup](../imgdoc/sareak/r2basicsetup.png)

### 3.2. Bideratzea eta NAT desaktibatzea (`Setup > Advanced Routing`)
R2 erdiko routerra denez, **Operating Mode** aukera `Router` moduan jarri dugu (NAT desaktibatzeko). Horrez gain, ruta estatiko bat gehitu dugu R1-eko sarera (`192.168.53.0/25`) iristeko, Gateway bezala R1-en WAN IP-a (`192.168.53.130`) ezarriz.

![R2 Advanced Routing](../imgdoc/sareak/r2routing.png)

### 3.3. Firewall-a (`Security > Firewall`)
Sare ezberdinen arteko trafikoa eta `ping` eskaerak ez blokeatzeko, **SPI Firewall** aukera desaktibatu (`Disable`) egin dugu.

![R2 Firewall](../imgdoc/sareak/r2firewall.png)

---

## 4. R1 Routerraren konfigurazioa (Linksys DD-WRT)

Azkenik, **R1** routerra konfiguratu dugu beste Linksys DD-WRT batekin.

![MikroTik NAT Action](../imgdoc/sareak/linksys1.jpg)

### 4.1. LAN, WAN eta DHCP (`Setup > Basic Setup`)
* **WAN (Static IP):** `192.168.53.130` (`255.255.255.224`), Gateway: `192.168.53.158`, DNS: `8.8.8.8` / `1.1.1.1`.
* **LAN:** `192.168.53.126` (`255.255.255.128`), `DHCP Server: Disable`.

![R1 Basic Setup](../imgdoc/sareak/r1basicsetup.png)

### 4.2. Firewall-a (`Security > Firewall`)
R2-rekin bezala, **SPI Firewall** aukera desaktibatu (`Disable`) dugu konexioa eta `ping`-ak baimentzeko.

![R1 Firewall](../imgdoc/sareak/r1firewall.png)

---

## 5. Konektibitate probak (Ping eta Wireshark)

Hiru routerrak konektatu ondoren, **Wireshark** erabiliz ICMP trafikoa kapturatu dugu, sare ezberdinen arteko konexioa egiaztatzeko:

* **R3 sareko ordenagailutik (`192.168.53.170`) R3 LAN-era (`192.168.53.174`):**
![Ping R3-tik R3 LAN-era](../imgdoc/sareak/ping1.png)

* **R3 sareko ordenagailutik (`192.168.53.170`) R2 LAN-era (`192.168.53.158`):**
![Ping R3-tik R2 LAN-era](../imgdoc/sareak/ping2.png)

* **R3 sareko ordenagailutik (`192.168.53.170`) R1 LAN-era (`192.168.53.126`):**
![Ping R3-tik R1 LAN-era](../imgdoc/sareak/ping3.png)

* **R3 sareko ordenagailutik (`192.168.53.170`) R1 sareko ordenagailura (`192.168.53.51`):**
![Ping R3-tik R1 PC-ra](../imgdoc/sareak/ping4.png)

* **R1 sareko ordenagailutik (`192.168.53.51`) R3 sareko ordenagailura (`192.168.53.170`):**
![Ping R1-etik R3 PC-ra](../imgdoc/sareak/ping5.png)

* **R3 sareko ordenagailutik (`192.168.53.170`) R2 sareko ordenagailura (`192.168.53.150`):**
![Ping R3-tik R2 PC-ra](../imgdoc/sareak/ping6.png)

* **R2 sareko ordenagailutik (`192.168.53.150`) R3 sareko ordenagailura (`192.168.53.170`):**
![Ping R2-tik R3 PC-ra](../imgdoc/sareak/ping7.png)

---

## 6. Wi-Fi eta mugikorren integrazioa (R2)

Ondoren, **R2** routerra Wi-Fi sarea emateko konfiguratu dugu (`Wireless > Basic Settings`), **AP** eta **Mixed** moduan jarriz eta `Berezoren_Wifi_T6` izena (SSID) ezarriz.

![R2 WiFi Basic Settings](../imgdoc/sareak/r2wifi.png)

Segurtasunari dagokionez (`Wireless > Wireless Security`), **WPA2 Personal** eta **AES** algoritmoa konfiguratu ditugu, `6taldea6` pasahitzarekin.

![R2 WiFi Security](../imgdoc/sareak/wifisecurity.png)

Routerrean DHCP zerbitzaria desaktibatuta dagoenez, mugikorretik konektatzeko IP helbidea eskuz (estatikoki) konfiguratu dugu:
* **IP:** `192.168.53.151`
* **Gateway:** `192.168.53.158`
* **Aurrizkia (Maskara):** `27` (`255.255.255.224`)
* **DNS:** `8.8.8.8` / `8.8.4.4`

![Mugikorreko IP konfigurazioa](../imgdoc/sareak/movil1.png)
![Mugikorra konektatuta](../imgdoc/sareak/movil2.png)

---

## 7. Web Zerbitzaria (IsardVDI + Windows Server 2019 + IIS)

Lehendabizi, Isard-en **Windows Server 2019** makina birtual bat abiarazi dugu oinarrizko konfigurazioarekin (`Web Zerbitzaria - 2. Erronka - 6T`) eta **VLAN 70** sarean konektatuta:

* **vCPUs:** 4
* **Memoria (RAM):** 8 GB
* **Disko busa:** Virtio
* **Sarea:** VLAN 70

![kaixo](../imgdoc/sareak/isardconfig.png)

Ondoren, web-zerbitzariari izena (`WebServer6T`) eta IP finkoa ezarri dizkiogu:

![kaixo](../imgdoc/sareak/isardizena.png)

* **IP helbidea:** `192.168.70.104`
* **Azpisare-maskara:** `255.255.255.0`
* **Ataria (Gateway):** `192.168.70.254`
* **DNS zerbitzaria:** `8.8.8.8`

![kaixo](../imgdoc/sareak/isardipa.png)

Orain, **IIS (Internet Information Services)** web-zerbitzari rola instalatu dugu (*Administrador del servidor* > *Agregar roles y características* > *Servidor web (IIS)*), gure webgunea bertan ostatatu ahal izateko.

![kaixo](../imgdoc/sareak/isardinstalazio.png)

Ondoren, gure GitHub-eko errepositoriotik (`jon-mendiguren/2.-ERRONKA---6.-taldea`) webgunearen fitxategiak deskargatu ditugu.

![kaixo](../imgdoc/sareak/isardgit.png)

Jarraian, webgunearen fitxategi guztiak (`css`, `img`, `js`, `index.html`, `orria1.html`...) **`C:\inetpub\wwwroot`** karpetan itsatsi ditugu.

![kaixo](../imgdoc/sareak/isardarchives.png)

Hori eginda, *Administrador del servidor* > *Herramientas* > *Administrador de Internet Information Services (IIS)* atalera joan gara, eta **`Default Web Site`** hautatuta, eskuineko **Iniciar** botoian klik egin dugu webgunea abiarazteko.

![kaixo](../imgdoc/sareak/webactivar.png)

Azkenik, Windows-eko **Firewall-a** desaktibatu dugu ping-ak iritsi ahal izateko, eta sareko edozein ordenagailutatik `http://192.168.70.104/` helbidea nabigatzailean jarriz webgunera sartzea lortu dugu.

## 8. Isard-eko web-zerbitzariaren integrazioa

Azkenik, **IsardVDI**-n dugun web-zerbitzaria (`http://192.168.70.104`) sarean integratu eta probatu dugu. R3 sarean dagoen ordenagailutik (`192.168.53.170`) webgunera zuzenean sartu gara:

![Web-zerbitzaria R3-tik](../imgdoc/sareak/webzerb1.png)

Eta Wireshark bidez egiaztatu dugu web-zerbitzarira egindako `ping` eskaerak ere ondo erantzuten dutela:

![Ping Isard web-zerbitzarira](../imgdoc/sareak/pingwebzerb.png)
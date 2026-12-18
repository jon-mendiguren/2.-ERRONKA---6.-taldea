---
layout: page
title: Sareak
---
# Sareak - 2. Erronka: Dokumentazioa

## 1. Sarearen IP banaketa

**Hasierako sarea:** `192.168.53.0`

**Sortu sareak:**
- **IT sarea:** 100 ekipo
- **Bezeroen sarea:** 20 ekipo
- **Inprimagailuen sarea:** 10 ekipo

## Kalkuluak

- **100 ekipo** $\rightarrow 2^7$
- **20 ekipo** $\rightarrow 2^5$
- **10 ekipo** $\rightarrow 2^4$

### 1. IT sarea (100 ekipo)

$$2^7 \rightarrow 11111111.11111111.11111111.10000000 \rightarrow 255.255.255.128$$

$$192.168.53.0 \;/\; 255.255.255.128 \rightarrow \mathbf{192.168.53.0/25}$$

- **Hasiera:** `192.168.53.0/25`
- **Amaiera:** `192.168.53.127/25`

**Broadcast:**
```text
192.168.53.0/25 -> 192.168.53.0|0000000
                   192.168.53.0|1111111 -> 192.168.53.127
```

### 2. Bezeroen sarea (20 ekipo)

$$2^5 \rightarrow 11111111.11111111.11111111.11100000 \rightarrow 255.255.255.224$$

$$192.168.53.128 \;/\; 255.255.255.224 \rightarrow \mathbf{192.168.53.128/27}$$

- **Hasiera:** `192.168.53.128/27`
- **Amaiera:** `192.168.53.159/27`

**Broadcast:**
```text
192.168.53.128/27 -> 192.168.53.100|00000
                     192.168.53.100|11111 -> 192.168.53.159/27
```

### 3. Inprimagailuen sarea (10 ekipo)

$$2^4 \rightarrow 11111111.11111111.11111111.11110000 \rightarrow 255.255.255.240$$

$$192.168.53.160 \;/\; 255.255.255.240 \rightarrow \mathbf{192.168.53.160/28}$$

- **Hasiera:** `192.168.53.160/28`
- **Amaiera:** `192.168.53.175/28`

**Broadcast:**
```text
192.168.53.160/28 -> 192.168.53.1010|0000
                     192.168.53.1010|1111 -> 192.168.53.175/28
```

## Laburpena

| Sarea | Ekipoak | Formula | Maskara | Hasiera | Amaiera |
| :--- | :---: | :---: | :--- | :--- | :--- |
| IT sarea | 100 | $2^7$ | `255.255.255.128` (`/25`) | `192.168.53.0/25` | `192.168.53.127/25` |
| Bezeroen sarea | 20 | $2^5$ | `255.255.255.224` (`/27`) | `192.168.53.128/27` | `192.168.53.159/27` |
| Inprimagailuen sarea | 10 | $2^4$ | `255.255.255.240` (`/28`) | `192.168.53.160/28` | `192.168.53.175/28` |

---

## 1.5 Sarearen planifikazio eskema 

Ondoren, sarearen eta routerren eskema orokorra diseinatu dugu. Eskema honetan, sare eta router bakoitzari dagozkion IP helbideak eta *Gateway*-ak zehaztu ditugu, baita zein routerrek izango duen NAT aktibatuta (**R3 - MikroTik**) eta zeintzuk funtzionatuko duten NAT gabe (**R2 eta R1 - Linksys**).

![Sarearen eta routerren eskema](../imgdoc/planifikazioa.png)

---

## 2. R3 Routerraren konfigurazioa (MikroTik)

Lehenik eta behin, **R3** routerra (**MikroTik**) konfiguratu dugu, bera izango baita gelako sarera (`192.168.70.0/24`) eta kanpora irteera ematen duen router nagusia.

![MikroTik routerboard](../imgdoc/mikrotiki.png)

Konfigurazioa modu erraz eta bisualean egiteko, **WinBox** programa instalatu eta erabili dugu.

![WinBox deskarga](../imgdoc/winboxdescarga.png)

### 2.1. Helbideak (`IP > Addresses`)
WinBox barruan, `IP > Addresses` atalera sartu gara WAN eta LAN interfazeen IP helbideak ezartzeko:
* **WAN (`ether1`):** `192.168.70.54/24` (Sarea: `192.168.70.0`)
* **LAN (`bridgeLocal`):** `192.168.53.174/28` (Sarea: `192.168.53.160`)

![MikroTik Addresses](../imgdoc/addresses.png)

### 2.2. Ibilbideak (`IP > Routes`)
Ondoren, `IP > Routes` atalean hiru ruta estatiko konfiguratu ditugu:
1. **Defektuzko ruta (`0.0.0.0/0`):** Gelako routerrera (`192.168.70.254` - `ether1`) kanpoko sarera irteera izateko.

![MikroTik defektuzko ruta](../imgdoc/rutadefault.png)

2. **R1 sarera ruta (`192.168.53.0/25`):** Hurrengo salto gisa R2-ren WAN IP-a (`192.168.53.162`) jarriz.

![MikroTik R1 ruta](../imgdoc/rutar1.png)

3. **R2 sarera ruta (`192.168.53.128/27`):** Hurrengo salto gisa R2-ren WAN IP-a (`192.168.53.162`) jarriz.

![MikroTik R2 ruta](../imgdoc/rutar2.png)

### 2.3. DNS konfigurazioa (`IP > DNS`)
Ondoren, DNS zerbitzariak konfiguratu ditugu `IP > DNS` atalean: `8.8.8.8` eta `1.1.1.1` jarri ditugu, eta **Allow Remote Requests** laukitxoa markatu dugu barneko ekipoek routerrari DNS eskaerak egin ahal izateko.

![MikroTik DNS](../imgdoc/dns.png)

### 2.4. NAT konfigurazioa (`IP > Firewall > NAT`)
Erronkak eskatzen duen bezala, **MikroTik (R3)** da NAT egingo duen router bakarra (gelako sarearekin konektatzeko). Horretarako, `srcnat` arau bat sortu dugu irteera interfaze bezala `ether1` (WAN) aukeratuz eta **Action** atalean `masquerade` jarriz.

![MikroTik NAT General](../imgdoc/natgeneral.png)
![MikroTik NAT Action](../imgdoc/nataction.png)

---

## 3. R2 Routerraren konfigurazioa (Linksys DD-WRT)

Bigarren routerra (**R2**) konfiguratzeko, DD-WRT firmwarea duen Linksys bat erabili dugu.

### 3.1. LAN, WAN eta DHCP (`Setup > Basic Setup`)
Lehenik eta behin LAN-a konfiguratu dugu (`192.168.53.158/27`). Ondoren, konfigurazioarekin jarraitzeko, ordenagailuari IP estatikoa jarri diogu sare berberean (`IP: 192.168.53.150`, `Maskara: 255.255.255.224`, `Gateway: 192.168.53.158`, `DNS: 8.8.8.8`).

Azkenik, WAN interfazea estatikoki konfiguratu dugu (`192.168.53.162/28`, Gateway: `192.168.53.174`) eta **DHCP Server** aukera `Disable`-n utzi dugu.

![R2 Basic Setup](../imgdoc/r2basicsetup.png)

### 3.2. Bideratzea eta NAT desaktibatzea (`Setup > Advanced Routing`)
R2 erdiko routerra denez, **Operating Mode** aukera `Router` moduan jarri dugu (NAT desaktibatzeko). Horrez gain, ruta estatiko bat gehitu dugu R1-eko sarera (`192.168.53.0/25`) iristeko, Gateway bezala R1-en WAN IP-a (`192.168.53.130`) ezarriz.

![R2 Advanced Routing](../imgdoc/r2routing.png)

### 3.3. Firewall-a (`Security > Firewall`)
Sare ezberdinen arteko trafikoa eta `ping` eskaerak ez blokeatzeko, **SPI Firewall** aukera desaktibatu (`Disable`) egin dugu.

![R2 Firewall](../imgdoc/r2firewall.png)

---

## 4. R1 Routerraren konfigurazioa (Linksys DD-WRT)

Azkenik, **R1** routerra konfiguratu dugu beste Linksys DD-WRT batekin.

### 4.1. LAN, WAN eta DHCP (`Setup > Basic Setup`)
* **WAN (Static IP):** `192.168.53.130` (`255.255.255.224`), Gateway: `192.168.53.158`, DNS: `8.8.8.8` / `1.1.1.1`.
* **LAN:** `192.168.53.126` (`255.255.255.128`), `DHCP Server: Disable`.

![R1 Basic Setup](../imgdoc/r1basicsetup.png)

### 4.2. Firewall-a (`Security > Firewall`)
R2-rekin bezala, **SPI Firewall** aukera desaktibatu (`Disable`) dugu konexioa eta `ping`-ak baimentzeko.

![R1 Firewall](../imgdoc/r1firewall.png)

---

## 5. Konektibitate probak (Ping eta Wireshark)

Hiru routerrak konektatu ondoren, **Wireshark** erabiliz ICMP trafikoa kapturatu dugu, sare ezberdinen arteko konexioa egiaztatzeko:

* **R3 sareko ordenagailutik (`192.168.53.170`) R3 LAN-era (`192.168.53.174`):**
![Ping R3-tik R3 LAN-era](../imgdoc/ping1.png)

* **R3 sareko ordenagailutik (`192.168.53.170`) R2 LAN-era (`192.168.53.158`):**
![Ping R3-tik R2 LAN-era](../imgdoc/ping2.png)

* **R3 sareko ordenagailutik (`192.168.53.170`) R1 LAN-era (`192.168.53.126`):**
![Ping R3-tik R1 LAN-era](../imgdoc/ping3.png)

* **R3 sareko ordenagailutik (`192.168.53.170`) R1 sareko ordenagailura (`192.168.53.51`):**
![Ping R3-tik R1 PC-ra](../imgdoc/ping4.png)

* **R1 sareko ordenagailutik (`192.168.53.51`) R3 sareko ordenagailura (`192.168.53.170`):**
![Ping R1-etik R3 PC-ra](../imgdoc/ping5.png)

* **R3 sareko ordenagailutik (`192.168.53.170`) R2 sareko ordenagailura (`192.168.53.150`):**
![Ping R3-tik R2 PC-ra](../imgdoc/ping6.png)

* **R2 sareko ordenagailutik (`192.168.53.150`) R3 sareko ordenagailura (`192.168.53.170`):**
![Ping R2-tik R3 PC-ra](../imgdoc/ping7.png)

---

## 6. Wi-Fi eta mugikorren integrazioa (R2)

Ondoren, **R2** routerra Wi-Fi sarea emateko konfiguratu dugu (`Wireless > Basic Settings`), **AP** eta **Mixed** moduan jarriz eta `Berezoren_Wifi_T6` izena (SSID) ezarriz.

![R2 WiFi Basic Settings](../imgdoc/r2wifi.png)

Segurtasunari dagokionez (`Wireless > Wireless Security`), **WPA2 Personal** eta **AES** algoritmoa konfiguratu ditugu, `6taldea6` pasahitzarekin.

![R2 WiFi Security](../imgdoc/wifisecurity.png)

Routerrean DHCP zerbitzaria desaktibatuta dagoenez, mugikorretik konektatzeko IP helbidea eskuz (estatikoki) konfiguratu dugu:
* **IP:** `192.168.53.151`
* **Gateway:** `192.168.53.158`
* **Aurrizkia (Maskara):** `27` (`255.255.255.224`)
* **DNS:** `8.8.8.8` / `8.8.4.4`

![Mugikorreko IP konfigurazioa](../imgdoc/movil1.png)
![Mugikorra konektatuta](../imgdoc/movil2.png)

---

## 7. Isard-eko web-zerbitzariaren integrazioa

Azkenik, **IsardVDI**-n dugun web-zerbitzaria (`http://192.168.70.104`) sarean integratu eta probatu dugu. R3 sarean dagoen ordenagailutik (`192.168.53.170`) webgunera zuzenean sartu gara:

![Web-zerbitzaria R3-tik](../imgdoc/webzerb1.png)

Eta Wireshark bidez egiaztatu dugu web-zerbitzarira egindako `ping` eskaerak ere ondo erantzuten dutela:

![Ping Isard web-zerbitzarira](../imgdoc/pingwebzerb.png)
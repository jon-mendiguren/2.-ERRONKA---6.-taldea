---
layout: page
title: Sistemak
---
# Sarrera

Proiektu honen helburu nagusia enpresaren beharrei erantzuten dien azpiegitura teknologiko fidagarria diseinatzea eta zabaltzea izan da. Horretarako, birtualizazio-ingurune desberdinak landu dira, bai ISARD plataforman bai VirtualBox erabiliz, zerbitzarien oinarrizko arkitektura eraikitzeko. Fase honetan arreta berezia jarri da hasierako konfigurazioan eta sistemen prestaketan; izan ere, oinarri horren sendotasunaren araberakoa da ondoren ezarri diren zerbitzu guztien funtzionamendu zuzena.

# Zerbitzari birtualizatua eta RAID 5 sistema

## Windows Server Hasierako Konfigurazioa

Lehenik eta behin, zerbitzariaren oinarrizko sistema hedatzeko urratsak eman dira VirtualBox birtualizazio-ingurunean. Zeregin horretarako, Windows Server 2022 edizioa hautatu da sistema eragile gisa, egonkortasuna eta segurtasun-ezaugarri aurreratuak eskaintzen dituelako. Makina birtuala sortu eta behar bezala identifikatzeko, Windows Server - 2. Erronka izena esleitu zaio, geroko kudeaketa lanetan erraz bereizteko.

![1. irudia](../imgdoc/sistemak/image_001.png)

Behin makina birtualaren oinarrizko datuak zehaztuta, sistema eragilearen errendimendu egokia bermatzeko beharrezko hardware birtualaren baliabideak esleitu dira. Zehazki, 6000 MB-ko (6 GB inguru) RAM memoria eta 4 prozesadore-nukleo (CPU) konfiguratu dira.

![2. irudia](../imgdoc/sistemak/image_002.png)

Ondoren, biltegiratze atala prestatzeko, disko gogor birtual berri bat sortu da VDI (VirtualBox Disk Image) formatuan. Diskoari 60,00 GB-ko tamaina eman zaio.

![3. irudia](../imgdoc/sistemak/imgaaa.png)

Hurrengo urratsean, zerbitzarian RAID 5 sistema bat ezartzeko beharrezkoak diren 3 disko gogor birtual berri sortu ditugu. Hiru unitateek parametro berdinak dituzte: 20,00 GB-ko edukiera eta VDI formatua.

![4. irudia](../imgdoc/sistemak/image_003.png)

Diskoen sorrerari amaiera emateko, babeskopiak eta WSUS eguneratzeak gordetzeko beste disko birtual bat gehitu diogu zerbitzariari. 50,00 GB-ko tamaina eman zaio VDI formatuan.

![5. irudia](../imgdoc/sistemak/image_004.png)

Biltegiratze-unitate guztiak sortu ondoren, makina birtualaren SATA kontrolagailura konektatu dira, hasierako instalaziorako eta geroko konfigurazioetarako prest gera daitezen. Azken egitura horrela geratu da:

![6. irudia](../imgdoc/sistemak/image_005.png)

Makina birtuala lehen aldiz abiarazi ondoren, Windows Server-en instalazioa martxan jarri da. Hasierako pantaila honetan, sistema eragilearen oinarrizko ezarpen erregionalak konfiguratu dira.

![Imagen image_007.png](../imgdoc/sistemak/image_006.png)

Hurrengo urratsean, instalatuko den Windows Server 2022 bertsioa hautatu da. Eskaintzen diren aukeren artean, `Windows Server 2022 SERVERSTANDARD (x64 arkitektura)` edizioa aukeratu da, mahaigaineko ingurune grafikoa barne hartzen duena, zerbitzariaren hasierako kudeaketa eta konfigurazioa errazteko.

![Imagen image_008.png](../imgdoc/sistemak/image_007.png)

Hurrengo pantailan, Windows Server sistema eragilea zein disko gogorretan instalatuko den zehaztu da. Makina birtualean sortutako unitate guztien artean, 60,0 GB-ko disko nagusia `(Drive 0 Unallocated Space)` hautatu da instalaziorako.

![Imagen image_009.png](../imgdoc/sistemak/image_008.png)

Diskoa hautatu ondoren, Windows Server-en instalazio-prozesua abiatu da.

![Imagen image_010.png](../imgdoc/sistemak/image_009.png)

Zerbitzaria sare lokalera modu zuzenean konektatzeko eta gainerako gailuekin komunikazioa bermatzeko, makina birtualaren sare-ezarpenak konfiguratu dira VirtualBox-en. Adaptador 1 gaituta dago eta `Adaptador puente (Bridge)` moduan ezarri da.

![Imagen image_011.png](../imgdoc/sistemak/image_010.png)

Behin sistema barruan, zerbitzariaren sare-txartelari **IP helbide estatikoa** esleitu zaio **TCP/IPv4** protokoloaren propietateetan, geroko domeinu-, DNS- eta kudeaketa-zerbitzuek modu egonkorrean funtziona dezaten. Ezarritako parametroak honako hauek dira:

- **IP helbidea:** `192.168.53.10`
- **Azpisare-maskara:** `255.255.255.128`
- **Atebide lehenetsia:** `192.168.53.126`
- **DNS zerbitzari hobetsia:** `8.8.8.8`

![Imagen image_012.png](../imgdoc/sistemak/image_011.png)

## RAID 5
### Zergatik aukeratu da RAID 5?

Enpresaren biltegiratze-beharrak aztertu ondoren, **RAID 5** arkitektura aukeratu da **erredundantzia, edukiera eta errendimenduaren arteko orekarik onena** eskaintzen duelako:

- **Akatsen aurkako tolerantzia (Segurtasuna):** Paritate-informazioa disko guztien artean banatzen denez, hiru diskoetatik batek huts egiten badu ere, datuak ez dira galtzen eta zerbitzariak lanean jarrai dezake arazoarik gabe.
- **Edukieraren aprobetxamendu ona:** RAID 1 bezalako sistemek edukieraren % 50 galtzen dute ispilu-kopiak egiteko. RAID 5-ean, aldiz, disko bakar baten tamaina baino ez da erabiltzen paritaterako; beraz, 20 GB-ko 3 diskorekin **40 GB erabilgarri** lortzen dira (espazio osoaren % 66 inguru).
- **Irakurketa-abiadura hobetua:** Datuak hainbat diskotan banatuta daudenez, fitxategiak irakurtzeko prozesua azkarragoa da, zerbitzariaren erantzun-denbora hobetuz.
- **Kostu-eraginkortasuna:** RAID 10 bezalako beste aukera seguru batzuekin alderatuta (gutxienez 4 disko behar dituztenak), RAID 5-ak babes maila handia eskaintzen du 3 disko soilekin, baliabideak optimizatuz.

RAID 5 bolumena sortzen hasi aurretik, **Disko-kudeatzailean** (*Administración de discos*) sartu gara eta sistema eragileak detektatutako disko berri guztiak (**Disco 1**, **Disco 2**, **Disco 3** eta **Disco 4**) hasieratu ditugu. Horretarako, **GPT (Tabla de particiones GUID)** partizio-estiloa hautatu da, sistema modernoetarako estandarra eta fidagarriena delako.

![Imagen image_014.png](../imgdoc/sistemak/image_013.png)

Ondoren, **RAID-5 bolumen berria** sortzeko morroia abiarazi da. Eskuragarri dauden diskoen artean, 20 GB inguruko hiru unitateak (**Disco 1**, **Disco 2** eta **Disco 3**) hautatu eta esleitu dira, `Disco 4` (babeskopietarako eta WSUS-erako prestatua) kanpoan utzita. Hori eginda, sistemak **40924 MB**-ko (40 GB inguru) tamaina erabilgarria kalkulatu du bolumen osoarentzat.

![Imagen image_015.png](../imgdoc/sistemak/image_014.png)

RAID 5 bolumeneko diskoak hautatu ondoren, sistemak sortutako bolumen berrira erraz sartzeko **unitate-letra** esleitu zaio. Kasu honetan, **E** letra aukeratu da.

![Imagen image_016.png](../imgdoc/sistemak/image_015.png)

Azkenik, datuak gorde ahal izateko, bolumena formateatu da. Horretarako, honako parametro hauek ezarri dira:

- **Fitxategi-sistema:** `NTFS`
- **Esleipen-unitatearen tamaina:** `Predeterminado`
- **Bolumenaren etiketa:** `Raid 5`

![Imagen image_017.png](../imgdoc/sistemak/image_016.png)

Prosezu guztia amaitu ondoren, horrela geratu da gure disko kudetzailea: 

![Imagen image_018.png](../imgdoc/sistemak/image_017.png)

### Disko Baten Hutsegitea

RAID 5 bolumenaren akatsen aurkako tolerantzia eta benetako eraginkortasuna egiaztatzeko, disko baten hutsegitea simulatuko da. Proba hori egin aurretik, bi fitxategi sortu dira **`E:\Proba`** karpetan, datuak osorik mantentzen direla ziurtatzeko:

- **`handia.bin`**: tamaina handiagoko fitxategi bitarra (**102.400 KB**).
- **`proba.txt`**: **1 KB**-ko testu-fitxategia.

[Imagen image_019.png](../imgdoc/sistemak/image_018.png)

Orain diskoaren hutsegitea eragingo dugu. Horretarako virtualbox-en disko bat kendu dugu, bizitza errealeko disko hutsegite bat simulatuz.

![Imagen image_020.png](../imgdoc/sistemak/image_019.png)

Disko administrazailean ikusi dezakegun bezala “error de redundancia” egoeran dago RAID-a eta diskoa “falta" bezala agertzen da. Baita ere artxiboak bertan jarraitzen dutela ikusi dezakegu

![Imagen image_021.png](../imgdoc/sistemak/image_020.png)
![Imagen image_022.png](../imgdoc/sistemak/image_021.png)

RAID-a berriro berreskuratu ahal izateko, diskoa berriro ere gehitu dugu

![Imagen image_005.png](../imgdoc/sistemak/image_005.png)

Disko administratzailean sartu eta reparar bolumen atala erabiliko dugu, RAID-a berreskuratzeko

![Imagen image_022.png](../imgdoc/sistemak/image_022.png)

Ondoren berriro ere gehitutako diskoa aukeratuko dugu eta hura dinamikoa bilakatzea ahalmenduko dugu.

![Imagen image_023.png](../imgdoc/sistemak/image_023.png)

Minutu gutxi batzuk itxaron ondoren, RAID5-a eta barneko artxiboak ondo daudela ziurtatu dugu.

![Imagen image_024.png](../imgdoc/sistemak/image_024.png)

Bukatzeko, faltan agertzen den diskoa kendu eta hasierako eskema berbera gelditzen zaigu.

![Imagen image_025.png](../imgdoc/sistemak/image_025.png)

# Babeskopien plana, automatizazioa eta biltegiratzea

Babeskopiak zerbitzarian ezartzea ezinbestekoa da enpresaren datuak seguru bermatzeko. Datu arazoak gertatzen badira hauek berrezkuratzeko. Horretarako hasieran babeskopientzako gorde genuen diskoa ezarriko dugu.

![Imagen image_132.png](../imgdoc/sistemak/image_131.png)

Babeskopietarako eta WSUS eguneratzeetarako gordetako **50,00 GB**-ko diskoan (**Disco 4**), **bolumen sinple berria** sortzeko morroia abiarazi da. Urrats honetan, bolumenaren tamaina zehaztu da eta eskuragarri dagoen espazio osoa esleitu zaio (**51182 MB**), diskoaren edukiera guztia aprobetxatzeko.

![Imagen image_133.png](../imgdoc/sistemak/image_132.png)

Bolumen sinplearen tamaina zehaztu ondoren, sistema eragiletik unitate horretara erraz sartzeko **unitate letra** esleitu zaio. Kasu honetan, **`B`** letra hautatu da.

![Imagen image_134.png](../imgdoc/sistemak/image_133.png)

Azkenik, datuak eta babeskopiak gorde ahal izateko, partizioa formateatu da. Horretarako, honako parametro hauek ezarri dira:

- **Fitxategi-sistema:** `NTFS`
- **Esleipen-unitatearen tamaina:** `Predeterminado`
- **Bolumenaren etiketa:** `BABESKOPIAK`

![Imagen image_135.png](../imgdoc/sistemak/image_134.png)

Hona hemen gure WSUS zein babeskopietarako esleitutako diskoa:

![Imagen image_136.png](../imgdoc/sistemak/image_135.png)

![Imagen image_137.png](../imgdoc/sistemak/image_136.png)


Zerbitzariko datuen eta sistemaren babeskopiak modu automatizatuan egiteko, Windows Server Backup (Copias de seguridad de Windows Server) ezaugarria instalatu da Zerbitzariaren Kudeatzailetik (Server Manager).

![Imagen image_138.png](../imgdoc/sistemak/image_137.png)

![Imagen image_139.png](../imgdoc/sistemak/image_138.png)


Tresna ireki ondoren, babeskopia pertsonalizatu bat programatu da egunero goizeko 02:00etan automatikoki exekutatzeko (erabiltzaileei lanean ez eragiteko). Babeskopian Sistemaren Egoera (Estado del sistema, non Active Directory eta GPOak gordetzen diren) eta RAID 5 bolumeneko departamentuetako karpeta partekatuak gehitu dira.

![Imagen image_140.png](../imgdoc/sistemak/image_139.png)

![Imagen image_141.png](../imgdoc/sistemak/image_140.png)

![Imagen image_142.png](../imgdoc/sistemak/image_141.png)

![Imagen image_143.png](../imgdoc/sistemak/image_142.png)

![Imagen image_144.png](../imgdoc/sistemak/image_143.png)

![Imagen image_145.png](../imgdoc/sistemak/image_144.png)

## Programazioaren egiaztapena

Programazioa behar bezala funtzionatzen duela frogatzeko, "Egin babeskopia orain" aukera erabiliz proba-kopia bat exekutatu da eskuz. Irudian ikusten den bezala, prozesua akatsik gabe amaitu da ("Osatuta" / "Completado"), berreskuratze-puntu bat sortuz.

![Imagen image_146.png](../imgdoc/sistemak/image_145.png)

![Imagen image_148.png](../imgdoc/sistemak/image_147.png)

## Diskoaren hutsegitea
Babeskopia erabilgarria dela eta datuak behar bezala leheneratu daitezkeela egiaztatzeko, proba-fitxategi bat ezabatu da RAID 5 (E:) bolumeneko karpeta partekatu batetik. Ondoren, Windows Server Backup tresnako "Berreskuratu..." (Recuperar...) aukera erabili da B: diskoko azken babeskopia-puntutik fitxategia hautatu eta jatorrizko kokapenera leheneratzeko. Irudian ikusten den bezala, prozesua akatsik gabe osatu da ("Osatuta" / "Completado") eta fitxategia berriro erabilgarri dago bere karpetan.

![Imagen image_149.png](../imgdoc/sistemak/image_148.png)

![Imagen image_150.png](../imgdoc/sistemak/image_149.png)

Orain artxiboa berreskuratzeko prozesua hasiko dugu:

![Imagen image_151.png](../imgdoc/sistemak/image_150.png)

![Imagen image_152.png](../imgdoc/sistemak/image_151.png)

![Imagen image_153.png](../imgdoc/sistemak/image_152.png)

![Imagen image_154.png](../imgdoc/sistemak/image_153.png)

![Imagen image_155.png](../imgdoc/sistemak/image_154.png)

![Imagen image_156.png](../imgdoc/sistemak/image_155.png)

![Imagen image_157.png](../imgdoc/sistemak/image_156.png)

Hona hemen eraginkortasun egiaztapena:

![Imagen image_158.png](../imgdoc/sistemak/image_157.png)
![Imagen image_159.png](../imgdoc/sistemak/image_158.png)

# Enpresaren domeinua eta bezeroen integrazioa

## Domeinua sortzen - UDG

### Zergatik sortu da domeinu bat?

Enpresaren sare-azpiegitura modu profesional, seguru eta eskalagarrian kudeatzeko, **Active Directory (AD DS)** oinarri duen domeinu bat ezartzea erabaki da. Sistema horrek honako abantaila nagusiak eskaintzen ditu:

- **Kudeaketa zentralizatua:** Erabiltzaileak, taldeak, ordenagailuak eta baliabideak leku bakar batetik administratzen dira, makina bakoitza banan-banan konfiguratzeko beharra saihestuz.

- **Segurtasun-politikak (GPO):** Talde-politiken bidez, sareko ekipo eta erabiltzaile guztiei segurtasun-arauak, murrizketak eta konfigurazio bateratuak aplika dakizkieke modu automatikoan.

- **Baliabideetarako sarbide kontrolatua:** Langile bakoitzak bere sailari eta baimen-mailari dagozkion karpeta partekatuetara soilik sarbidea duela bermatzen da, informazioaren konfidentzialtasuna babestuz.

- **Eskalagarritasuna eta antolaketa:** Enpresa hazten doan heinean, langile edo gailu berriak gehitzea oso azkarra eta erraza da, Antolakuntza Unitateen (OU) bidez egitura argi mantenduz.

Active Directoryren domeinu-zerbitzuen (AD DS) rola aukeratu dugu, domeinua sortzeko behar dena.

![Imagen image_026.png](../imgdoc/sistemak/image_026.png)

Behin **Active Directory-ren domeinu-zerbitzuen (AD DS)** rola instalatuta, zerbitzaria domeinu-kontrolatzaile gisa sustatzeko morroia abiarazi da `UDG6` zerbitzarian. Hasierako urrats honetan, **baso berri bat gehitzea** (*Agregar un nuevo bosque*) hautatu da eta enpresako sareko domeinu izen moduan **`udg.local`** zehaztu da.

![Imagen image_027.png](../imgdoc/sistemak/image_027.png)

Domeinu-kontrolatzailea DNS zerbitzaria eta katalogo globala ere izango da. DSRM pasahitza ADa berreskuratzeko da eta “6Taldea” izatea erabaki dugu.

![Imagen image_028.png](../imgdoc/sistemak/image_028.png)

![Imagen image_030.png](../imgdoc/sistemak/image_030.png)

Aurrebaldintzak beteta: abisu batzuk daude, baina errorerik ez. Instalatzeko prest.

![Imagen image_031.png](../imgdoc/sistemak/image_031.png)

Domeinua instalatu ondoren, domeinu barruan sartzea ahalbidetzen da zerbitzarian.

![Imagen image_032.png](../imgdoc/sistemak/image_032.png)

# Erabiltzaileak, taldeak eta antolaketa (UA)

## Domeinuko Antolakuntza Unitateak

Ondoren domeinuko antolakuntza unitateen egitura garatu dugu.

Domeinuko baliabideak modu argi, antolatu eta eskalagarrian kudeatzeko, **Antolakuntza Unitateen (OU)** egitura hierarkikoa diseinatu da `UDG` barruan. Era horretan, erabiltzaileak, ekipoak eta taldeak bereizita geratzen dira, gerora baimenak eta talde-politikak (GPO) zehaztasunez aplikatu ahal izateko:

- **`Erabiltzaileak`**: Langile guztien kontuak biltzen dituen unitatea. Enpresaren egiturari jarraituz, hiru azpiunitate edo sailetan banatu da (**`IT`**, **`Marketing`** eta **`Zuzendaritza`**), eta sail bakoitzean dagokion langilea sartu da.

- **`Ordenagailuak`**: Domeinura lotutako ekipo eta lanpostu guztiak erabiltzaileetatik bereizita antolatzeko unitatea.

- **`Taldeak`**: Baimenen kudeaketa zentralizatzeko sortutako unitatea. Bi azpiunitatetan egituratu da: **`Globalak`** (erabiltzaileak biltzeko talde globalak) eta **`Domeinu Lokala`** (baliabideetarako sarbide baimenak esleitzeko talde lokalak).

![Imagen image_033.png](../imgdoc/sistemak/image_033.png)

Zuzendaritza barnean `Markel Zatika` erabiltzailea sartu da. 

![Imagen image_035.png](../imgdoc/sistemak/image_034.png)

IT barnean `Samir El Ouafi` erabiltzailea sartu da. 

![Imagen image_036.png](../imgdoc/sistemak/image_035.png)

Marketin barnean `Jon Mendiguren` erabiltzailea sortu da.

![Imagen image_037.png](../imgdoc/sistemak/image_036.png)

Antolakuntza Unitateen egitura prestatu ondoren, `UDG\Taldeak\Globalak` unitatearen barruan segurtasun-talde globalak (**TG**) sortu dira. Talde horien helburua enpresako erabiltzaileak sailen arabera multzokatzea da, geroko baimen-kudeaketa errazteko:

- **`TG_Zuzendaritza`**: Zuzendaritza saileko kideak biltzeko.
- **`TG_Marketing`**: Marketin saileko kideak biltzeko.
- **`TG_IT`**: Informatika (IT) saileko kideak biltzeko.
- **`TG_Langileak_UDG`**: Enpresako langile guztiak batera biltzeko talde orokorra.

![Imagen image_038.png](../imgdoc/sistemak/image_037.png)

Taldeak sortu ostean, dagokien langilea esleitu zaio bakoitzari. `TG_Zuzendaritza` taldean **Markel Zatika** (`udg.local/UDG/Erabiltzaileak/Zuzendaritza`) gehitu da kide gisa.

![Imagen image_039.png](../imgdoc/sistemak/image_038.png)

- **`TG_Marketing`**: **Jon Mendiguren** (`udg.local/UDG/Erabiltzaileak/Marketing`) esleitu da.

![Imagen image_040.png](../imgdoc/sistemak/image_039.png)

- **`TG_IT`**: **Samir El Ouafi** (`udg.local/UDG/Erabiltzaileak/IT`) esleitu da.

![Imagen image_041.png](../imgdoc/sistemak/image_040.png)

- **Azkenik, `TG_Langileak_UDG`**: Langile guztiak esleitu dira.

![Imagen image_042.png](../imgdoc/sistemak/image_041.png)

Bestalde, `UDG\Taldeak\Domeinu Lokala` unitatearen barruan **Domeinu Lokaleko segurtasun-taldeak (DL)** sortu dira. Talde horien zeregina enpresako karpeta partekatuen gaineko sarbide-baimenak kontrolatzea da, **RW** (*Read/Write*, irakurtzeko eta idazteko) eta **RO** (*Read Only*, irakurtzeko soilik) mailen arabera bereizita:

- **`DL_Karpeta_Zuzendaritza_RW`**: Zuzendaritzako karpetan irakurtzeko eta idazteko baimenak.
- **`DL_Karpeta_Marketing_RW`**: Marketin saileko karpetan irakurtzeko eta idazteko baimenak.
- **`DL_Karpeta_Marketing_RO`**: Marketin saileko karpetan irakurtzeko soilik baimenak.
- **`DL_Karpeta_IT_RW`**: IT saileko karpetan irakurtzeko eta idazteko baimenak.
- **`DL_Karpeta_Publikoa_RW`**: Karpeta publikoan irakurtzeko eta idazteko baimenak.

![Imagen image_043.png](../imgdoc/sistemak/image_042.png)

Domeinu Lokaleko (DL) taldeak sortu ondoren, dagozkien Talde Globalak (TG) esleitu zaizkie kide gisa, AGDLP eredua jarraituz:

- **`DL_Karpeta_Zuzendaritza_RW`**: `TG_Zuzendaritza` talde globala gehitu da, Zuzendaritzako kideek beren karpetan irakurtzeko eta idazteko baimena izan dezaten.

![Imagen image_044.png](../imgdoc/sistemak/image_043.png)

- **`DL_Karpeta_Marketing_RW`**: `TG_Marketing` talde globala gehitu da, Marketin saileko langileek beren karpetan irakurtzeko eta idazteko baimena izan dezaten.

![Imagen image_045.png](../imgdoc/sistemak/image_044.png)

- **`DL_Karpeta_Marketing_RO`**: `TG_Zuzendaritza` taldea gehitu da, Zuzendaritzak Marketin saileko dokumentuak ikusi ahal izateko, baina aldaketarik egin gabe (irakurtzeko soilik).

![Imagen image_046.png](../imgdoc/sistemak/image_045.png)

- **`DL_Karpeta_IT_RW`**: `TG_IT` taldea gehitu da, IT saileko langileek beren karpetan irakurtzeko eta idazteko baimen osoa izan dezaten.

![Imagen image_047.png](../imgdoc/sistemak/image_046.png)

Azkenik, **`DL_Karpeta_Publikoa_RW`** taldean `TG_Langileak_UDG` gehitu da, enpresako langile guztiek karpeta publikoan irakurri eta idatzi ahal izateko.

![Imagen image_048.png](../imgdoc/sistemak/image_047.png)

# Zerbitzariaren urrutiko kudeaketa

## RDP - URRUNEKO KUDEAKETA

Zerbitzariko rolak eta zerbitzuak urrunetik kudeatzeko aukera gaitzeko, RDP erabili dugu. Gainera, urruneko mahaigaina aktibatu dugu NLArekin (Network Level Authentication): saioa hasi aurretik erabiltzailea eta pasahitza eskatzen ditu, sarbidea seguroagoa bilakatuz.


![Imagen image_185.png](../imgdoc/sistemak/image_184.png)
![Imagen image_186.png](../imgdoc/sistemak/image_185.png)


Lehenengo bezerotik urruneko mahaigaina erabiliz UDG6 zerbitzarira konektatu gara domeinuko administratzailearekin.


![Imagen image_187.png](../imgdoc/sistemak/image_186.png)

![Imagen image_188.png](../imgdoc/sistemak/image_187.png)

![Imagen image_189.png](../imgdoc/sistemak/image_188.png)

Gainera, urruneko kontrola erabiliz, erabiltzaile berri bat sortu dugu, beraz, zerbitzaria urrunetik kudeatu daiteke.

![Imagen image_191.png](../imgdoc/sistemak/image_190.png)
![Imagen image_192.png](../imgdoc/sistemak/image_191.png)


Beste erabiltzaile batekin sartzen saiatu gara, baina baimenik ez duenez errorea eman digu. Domeinuko administratzaileek soilik kudea dezakete zerbitzaria urrunetik.

![Imagen image_192.png](../imgdoc/sistemak/image_192.png)

Urruneko kudeaketa (RDP): Zerbitzarian urruneko mahaigaina aktibatu dugu NLArekin. Bezero makina birtual batetik administratzailearekin konektatuta, zerbitzaria kudeatu daiteke zerbitzarian aurrean egon gabe. Segurua da: NLAak saioa hasi aurretik autentifikazioa eskatzen du eta erabiltzaile arruntek ez dute konektatzeko baimenik.

# Karpeta zentralizatuak eta baimenak

## Karpetak eta Baimenak

RAID 5 unitatean UDG  karpeta nagusia eta sail bakoitzeko azpikarpetak (Zuzendaritza, Marketing, IT, Publikoa) sortu dira. Sareko sarbidea gaitzeko SMB baimenak zabaldu dira (Usuarios autentificados -> Kontrol osoa), eta benetako murrizketak NTFS baimenen (Segurtasuna) bidez ezarri dira herentzia hautsiz eta DL_ taldeei soilik dagozkien baimenak emanez.

![Imagen image_049.png](../imgdoc/sistemak/image_048.png)

Lau karpetetan NTFS herentzia desgaitu da eta Erabiltzaileak (Users) talde lehenetsia kendu da, baimenik gabeko sarbideak erabat blokeatzeko. SYSTEM eta Administratzaileak taldeek kontrol osoa mantentzen dute karpeta guztietan. Gainera, gutxieneko pribilegioaren printzipioa jarraituz, Zuzendaritza sailak ez du sarbiderik IT karpetan

Baimenen taula:

| Karpeta (RAID 5) | SMB Baimena (Sarea) | Talde Globala (TG_) | Domeinu Lokaleko Taldea (DL_) | NTFS Baimena (Segurtasuna) | Erabiltzaileak |
| --- | --- | --- | --- | --- | --- |
| Zuzendaritza | Usuarios autentificados (Kontrol osoa) | TG_Zuzendaritza | DL_Karpeta_Zuzendaritza_RW | Aldatu (Modify) | markel |
| Marketing | Usuarios autentificados (Kontrol osoa) | TG_Marketing / TG_Zuzendaritza | DL_Karpeta_Marketing_RW / DL_Karpeta_Marketing_RO | Aldatu (Modify) / Irakurri eta exekutatu (Read & execute) | jon (RW) / markel (RO) |
| IT | Usuarios autentificados (Kontrol osoa) | TG_IT | DL_Karpeta_IT_RW | Aldatu (Modify) | Samir |
| Publikoa | Usuarios autentificados (Kontrol osoa) | TG_Langileak_UDG | DL_Karpeta_Publikoa_RW | Aldatu (Modify) | markel, jon, Samir |

### SMB Baimenak (Sarea)

**UDG KARPETA NAGUSIA:**

![Imagen image_050.png](../imgdoc/sistemak/image_049.png)

![Imagen image_051.png](../imgdoc/sistemak/image_050.png)

**IT KARPETA:**

![Imagen image_052.png](../imgdoc/sistemak/image_051.png)

![Imagen image_053.png](../imgdoc/sistemak/image_052.png)

**MARKETING KARPETA:**

![Imagen image_054.png](../imgdoc/sistemak/image_053.png)

![Imagen image_055.png](../imgdoc/sistemak/image_054.png)

**PUBLIKOA KARPETA:**

![Imagen image_056.png](../imgdoc/sistemak/image_055.png)

![Imagen image_057.png](../imgdoc/sistemak/image_056.png)

**ZUZENDARITZA KARPETA:**

![Imagen image_058.png](../imgdoc/sistemak/image_057.png)

![Imagen image_059.png](../imgdoc/sistemak/image_058.png)

### NTFS Baimenak (Segurtasuna)

NTFS baimenen (Segurtasuna) bidez ezarri dira herentzia hautsiz eta DL_ taldeei soilik dagozkien baimenak emanez. Segurtasun-irizpide profesionalak jarraituz, Zuzendaritza sailari ez zaio IT karpetarako sarbiderik eman. Horren arrazoia gutxieneko pribilegioaren printzipioa (Principle of Least Privilege) aplikatzea da: erabiltzaile bakoitzak bere eguneroko lana betetzeko behar dituen baliabideak soilik eskuratu behar ditu. IT karpetak azpiegitura teknikoarekin, zerbitzariaren konfigurazioarekin eta segurtasun-kopiekin lotutako fitxategi kritikoak gordetzen ditu; beraz, sarbidea IT sailera soilik mugatzeak informazio sentikorraren konfidentzialtasuna babesten du eta nahi gabeko aldaketak edo ezabatzeak saihesten ditu. Zuzendaritzarekin partekatu beharreko txosten teknikoak Publikoa karpetaren bidez partekatuko dira.

**ZUZENDARITZA KARPETA:**

![Imagen image_060.png](../imgdoc/sistemak/image_059.png)

**IT KARPETA:**

![Imagen image_061.png](../imgdoc/sistemak/image_060.png)

**MARKETING KARPETA:**

![Imagen image_062.png](../imgdoc/sistemak/image_061.png)

**PUBLIKOA KARPETA:**

![Imagen image_063.png](../imgdoc/sistemak/image_062.png)

## Bezeroak Sortzen

Orain bezero bakoitzari makina birtual bat sortuko diogu domeinura sartzeko eta karpeten baimenak ondo dauden berrikusteko. Windows 11 pro instalatu diegu.

Hauxe izan da 3 makineri aplikatu izan zaien konfigurazioa, bakoitzari dagokion izena emanez:

![Imagen image_064.png](../imgdoc/sistemak/image_063.png)

![Imagen image_065.png](../imgdoc/sistemak/image_064.png)

![Imagen image_066.png](../imgdoc/sistemak/image_065.png)

Gainera, gure sarera konektatu ahal izateko, sareko konfigurazioan “Adaptador puente” aukeratu dugu.

![Imagen image_067.png](../imgdoc/sistemak/image_066.png)

Hiru bezeroak kofiguratu eta instalatu ostean, bezero eta IP finkoak ezarri dizkiogu bakoitzari eta domeinura sartu ditugu:

| MAKINA | ERABILTZAILEA | IP |
| --- | --- | --- |
| 1 | Markel | 192.168.53.21/25 |
| 2 | Jon | 192.168.53.22/25 |
| 3 | Samir | 192.168.53.23/25 |

Lehenengo bezeroan, lehendabizi IP finkoa jarri diogu gure azpisarean:

Ondoren domeinura sartu dugu:

![Imagen image_070.png](../imgdoc/sistemak/image_069.png)

### 1. Bezeroa: Markel Zatika (markel — Zuzendaritza)

Lehenengo bezeroan, lehendabizi IP finkoa jarri diogu:

![Imagen image_070.png](../imgdoc/sistemak/image_069.png)

Ondoren domeinura sartu dugu:

![Imagen image_071.png](../imgdoc/sistemak/image_070.png)

**Zuzendaritza eta Publikoa karpetak (Baimenduta - RW):**

Irudian ikusten den bezala, markel erabiltzaileak (TG_Zuzendaritza eta TG_Langileak_UDG taldeen bidez) Zuzendaritza eta Publikoa karpetetara sartzeko eta fitxategiak sortu/aldatzeko baimena du (DL_Karpeta_Zuzendaritza_RW eta DL_Karpeta_Publikoa_RW).

![Imagen image_077.png](../imgdoc/sistemak/image_076.png)
![Imagen image_076.png](../imgdoc/sistemak/image_075.png)


**Marketing karpeta (Irakurketa soilik - RO):**

markel erabiltzaileak Marketing karpetako edukiak ikus ditzake, baina fitxategi berri bat sortzen edo aldatzen saiatzean sistemak sarbidea ukatzen dio (DL_Karpeta_Marketing_RO taldeak irakurtzeko baimena soilik duelako).

![Imagen image_074.png](../imgdoc/sistemak/image_073.png)
![Imagen image_075.png](../imgdoc/sistemak/image_074.png)

**IT karpeta (Ukatuta):**

Segurtasun-arrazoiengatik (gutxieneko pribilegioaren printzipioa), Zuzendaritza sailak ez du baimenik IT karpetan sartzeko, eta irudian errorea/ukapena agertzen da.


![Imagen image_072.png](../imgdoc/sistemak/image_071.png)

### 2. Bezeroa: Jon Mendiguren (jon — Marketing)

Bigarren bezeroarekn berdina egin dugu, IP finkoa ezarri diogu eta domeinura sartu dugu.

![Imagen image_078.png](../imgdoc/sistemak/image_077.png)
![Imagen image_079.png](../imgdoc/sistemak/image_078.png)


**Marketing eta Publikoa karpetak (Baimenduta - RW):**

jon erabiltzaileak arazorik gabe atzitzen ditu Marketing eta Publikoa karpetak, eta bertan fitxategiak sortzeko eta editatzeko baimen osoa du (DL_Karpeta_Marketing_RW eta DL_Karpeta_Publikoa_RW).

![Imagen image_080.png](../imgdoc/sistemak/image_079.png)
![Imagen image_081.png](../imgdoc/sistemak/image_080.png)


**Zuzendaritza eta IT karpetak (Ukatuta):**

Beste sailetako informazioa babesteko, jon erabiltzaileak ezin du Zuzendaritza ezta IT karpetetan sartu; NTFS baimenek sarbidea blokeatzen diote eta ukapen-mezua bistaratzen da.


![Imagen image_082.png](../imgdoc/sistemak/image_081.png)

![Imagen image_085.png](../imgdoc/sistemak/image_084.png)


### 3. Bezeroa: Samir El Ouafi (Samir — IT)

Bukatzeko, hirugarren bezeroarekin beste bien berbera egin dugu. IP finkoa ezarri, izena aldatu eta domeinura sartu.

![Imagen image_086.png](../imgdoc/sistemak/image_085.png)
![Imagen image_087.png](../imgdoc/sistemak/image_086.png)


**IT eta Publikoa karpetak (Baimenduta - RW):**

Samir erabiltzaileak IT eta Publikoa karpetetara sartu eta fitxategiak sortzeko/aldatzeko baimena du (DL_Karpeta_IT_RW eta DL_Karpeta_Publikoa_RW).

![Imagen image_088.png](../imgdoc/sistemak/image_087.png)
![Imagen image_090.png](../imgdoc/sistemak/image_089.png)



**Zuzendaritza eta Marketing karpetak (Ukatuta):**

AGDLP eredua jarraituz, Samir (TG_IT) ez da Zuzendaritza edo Marketing taldeetako kidea; beraz, karpeta horietara sartzen saiatzean sistemak sarbidea ukatzen dio.


![Imagen image_089.png](../imgdoc/sistemak/image_088.png)
![Imagen image_091.png](../imgdoc/sistemak/image_090.png)



Hiru bezeroak domeinuan sartuta eta beraien baimenak komprobatuta ditugu. Orain, gure domeinuko zerbitzarian 3 gailu berri atera direla antzeman dezakegu, hauek gure domeinu barnean sartu ditugu.

![Imagen image_092.png](../imgdoc/sistemak/image_091.png)

# Karpetak idazmahaian automatikoki eta direktibak (GPO)

## Talde Politikak (GPO):

Domeinuko erabiltzaileen eta ekipoen kudeaketa zentralizatzeko eta segurtasuna indartzeko, hiru Talde Politika (GPO) sortu eta lotu dira UDG.local domeinuko Antolakuntza-Unitateetan (UA). Horrela, baimen-murrizketak eta sareko baliabideen konfigurazioa modu automatikoan aplikatzen zaizkie dagokien saileko erabiltzaileei, banan-banan konfiguratu beharrik gabe.

Enpresaren irudi korporatiboa bateratzeko, Talde Politika hau sortu eta UDG > Erabiltzaileak Antolakuntza-Unitatean lotu da.

![Imagen image_094.png](../imgdoc/sistemak/image_093.png)


Politika honek  \192.168.53.10\Publikoa\fondo_udg.jpg irudia ezartzen du mahaigaineko atzeko plano gisa langile guztien ekipoetan saioa hastean.

Lehendabizi irudia UDG/Publikoa karpetan gordeko dugu, domenuko pertsona guztiek ikusi dezaten:

![Imagen image_093.png](../imgdoc/sistemak/image_092.png)

Eskuineko klik-a, editar eta hurrengo ruta hau jarraitu: Configuración de usuario > Directivas > Plantillas administrativas > Desktop > Desktop eta “Tapiz de escritorio” aukeratu.

![Imagen image_095.png](../imgdoc/sistemak/image_094.png)


Orain hiru bezeroetan egingo dugu proba:


![Imagen image_096.png](../imgdoc/sistemak/image_095.png)

![Imagen image_097.png](../imgdoc/sistemak/image_096.png)

![Imagen image_098.png](../imgdoc/sistemak/image_097.png)


Segurtasun-neurri gisa, Marketing saileko erabiltzaileei Kontrol Panela eta Sistemaren Ezarpenak blokeatu zaizkie, nahi gabeko konfigurazio-aldaketak saihesteko.

![Imagen image_099.png](../imgdoc/sistemak/image_098.png)

Ruta: Configuración de usuario > Directivas > Plantillas administrativas > Panel de control.

![Imagen image_099.png](../imgdoc/sistemak/GPO-MKT.png)

Irudian ikusten den bezala, jon erabiltzailea irekitzen saiatzean sistemak ukapen-mezua erakusten du.

![Imagen image_100.png](../imgdoc/sistemak/image_099.png)

Erabiltzaileei enpresako baliabideetarako sarbidea errazteko, Talde Politika hau sortu eta UDG > Erabiltzaileak Antolakuntza-Unitatean lotu da. Politika honek \\192.168.53.10 zerbitzariko karpeta partekatuetara daraman Carpetas UDG lasterbidea sortzen du automatikoki langile guztien mahaigainean saioa hastean.

![Imagen image_101.png](../imgdoc/sistemak/image_100.png)

Ruta: Configuración de usuario > Preferencias > Configuración de Windows > Accesos directos (Shortcuts).

Ondoren, acceso directo berri bat sortuko dugu:

![Imagen image_102.png](../imgdoc/sistemak/image_101.png)

Orain hiru bezeroetan ikusiko dugu ea ondo aplikatu izan den:

![Imagen image_103.png](../imgdoc/sistemak/image_102.png)

![Imagen image_104.png](../imgdoc/sistemak/image_103.png)

![Imagen image_105.png](../imgdoc/sistemak/image_104.png)


Bukatzen joateko bezero bakoitzari aplikatzen zaizkion GPOak (gpresult /r):

**BEZERO1:**

![Imagen image_106.png](../imgdoc/sistemak/image_105.png)
![Imagen image_107.png](../imgdoc/sistemak/image_106.png)


**BEZERO2:**

![Imagen image_108.png](../imgdoc/sistemak/image_107.png)
![Imagen image_109.png](../imgdoc/sistemak/image_108.png)


**BEZEROA3:**

![Imagen image_110.png](../imgdoc/sistemak/image_109.png)
![Imagen image_111.png](../imgdoc/sistemak/image_110.png)

# Baliabideen monitorizazioa eta alertak

## Zerbitzaria Monitorizatzeko Alertak

Zerbitzariaren errendimendua kontrolatzeko, perfmon tresna konfiguratu da baliabide nagusiak (CPU, RAM, RAID 5 diskoa eta sarea) denbora errealean monitorizatzeko.

![Imagen image_112.png](../imgdoc/sistemak/image_111.png)

Gainera, Espezio_Alerta_RAID5 muga-alerta sortu da RAID 5 bolumeneko espazio librearen ehunekoa zaintzeko.

Orain, alerta desberdinak sortu ditugu zerbitzaria monitorizatuta edukitzeko.

**CPU ALERTA:**

![Imagen image_113.png](../imgdoc/sistemak/image_112.png)

![Imagen image_114.png](../imgdoc/sistemak/image_113.png)

![Imagen image_115.png](../imgdoc/sistemak/image_114.png)

![Imagen image_116.png](../imgdoc/sistemak/image_115.png)


**RAM ALERTA:**

![Imagen image_117.png](../imgdoc/sistemak/image_116.png)

![Imagen image_118.png](../imgdoc/sistemak/image_117.png)

![Imagen image_119.png](../imgdoc/sistemak/image_118.png)

![Imagen image_120.png](../imgdoc/sistemak/image_119.png)


**DISKOAREN ESPAZIO ALERTA:**

![Imagen image_121.png](../imgdoc/sistemak/image_120.png)

![Imagen image_122.png](../imgdoc/sistemak/image_121.png)

![Imagen image_123.png](../imgdoc/sistemak/image_122.png)

![Imagen image_124.png](../imgdoc/sistemak/image_123.png)

**SARE ALERTA:**

![Imagen image_125.png](../imgdoc/sistemak/image_124.png)

![Imagen image_126.png](../imgdoc/sistemak/image_125.png)

![Imagen image_127.png](../imgdoc/sistemak/image_126.png)

![Imagen image_128.png](../imgdoc/sistemak/image_127.png)


Azkenik alerta guztiak aktibatu ditugu hauek zerbitzarian ezartzeko.

![Imagen image_129.png](../imgdoc/sistemak/image_128.png)

Orain alerta saltatzeko proba bat egingo dugu, horretarako, diskoaren espazioa monitorizatzen duen alerta editatuko dugu honek salto egiteko

![Imagen image_130.png](../imgdoc/sistemak/image_129.png)

Hona hemen zerbitzarian salto egin duen alertak:

![Imagen image_131.png](../imgdoc/sistemak/image_130.png)

Orain hasierako baliora ezarriko dugu monitorizazioa eta hurrengo pausora juango gara.

![Imagen image_130.png](../imgdoc/sistemak/image_129.png)

# WSUS zerbitzua (eguneratze zentralizatuak)

## WSUS -  Eguneratzeak Modu Zentralizatuan

Domeinuko ekipoen eguneratzeak modu zentralizatuan kudeatzeko eta sareko banda-zabalera aurrezteko, Windows Server Update Services (WSUS) rola instalatu eta konfiguratu da zerbitzarian (UDG6).

![WSUS imstalatzen](../imgdoc/sistemak/wsus.png)

![Imagen image_160.png](../imgdoc/sistemak/image_160.png)

![Imagen image_161.png](../imgdoc/sistemak/image_161.png)

![Imagen image_162.png](../imgdoc/sistemak/image_162.png)

![Imagen image_163.png](../imgdoc/sistemak/image_163.png)

Ondoren WSUS ahalbidetuko duen GPOa sortuko dugu gure ekipoen antolakuntza unitatean:

![WSUS GPO](../imgdoc/sistemak/wsusGPO.png)
![WSUS GPO](../imgdoc/sistemak/gpo1.png)
![WSUS GPO](../imgdoc/sistemak/gpo2.png)

# WDS zerbitzua (SO instalazioa sare bidez)

## WDS

Ekipo bezeroak sarearen bidez (PXE abiaraztea erabiliz) instalatzeko eta USB edo DVD fisikoez ez arduratzeko, WDS (Servicios de implementación de Windows) rola instalatu da Zerbitzariaren Kudeatzaileko (Server Manager) "Gehitu rolak eta ezaugarriak" morroiaren bidez. Inplementazio-zerbitzaria (Servidor de implementación) eta Garraio-zerbitzaria (Servidor de transporte) osagaiak hautatu dira.

![Imagen image_165.png](../imgdoc/sistemak/image_164.png)

![Imagen image_166.png](../imgdoc/sistemak/image_165.png)

![Imagen image_167.png](../imgdoc/sistemak/image_166.png)

Instalatu ondoren hurrengo urratsak jarraitu ditugu:

![Imagen image_168.png](../imgdoc/sistemak/image_167.png)

![Imagen image_169.png](../imgdoc/sistemak/image_168.png)

![Imagen image_170.png](../imgdoc/sistemak/image_169.png)

![Imagen image_171.png](../imgdoc/sistemak/image_170.png)


Guztia konfiguratu ondoren, Windows 11 ISO bat deskargatu dugu makina birtualean eta hura montatu dugu.

![Imagen image_172.png](../imgdoc/sistemak/image_171.png)

Imágenes de arranque > Agregar imagen de arranque.


![Imagen image_173.png](../imgdoc/sistemak/image_172.png)
![Imagen image_174.png](../imgdoc/sistemak/image_173.png)


Imágenes de instalación > Agregar grupo de imágenes eta Windows 11 atala sortu dugu.


![Imagen image_175.png](../imgdoc/sistemak/image_174.png)
![Imagen image_176.png](../imgdoc/sistemak/image_175.png)
![Imagen image_177.png](../imgdoc/sistemak/image_176.png)
 
Guztia abiarazi dugu eta aurrera jarraitu dugu.

Orain makina birtual berri bat sortuko dugu, ISO gabe, disko hutsarekin, 3 CPU, 4GB RAM eta 40 GB espaziorekin (EFI kenduta).


![Imagen image_180.png](../imgdoc/sistemak/image_179.png)

![Imagen image_181.png](../imgdoc/sistemak/image_180.png)

![Imagen image_182.png](../imgdoc/sistemak/image_181.png)


Sare opzioa lehenetsi dugu.

![Imagen image_183.png](../imgdoc/sistemak/image_182.png)

Makinak DHCP-a hartzen du baina ezin dugu instalazioa abiarazi makinak ez baitu artxiboa bilatzen.

![WDS ERROREA](../imgdoc/sistemak/wdserrorea.png)





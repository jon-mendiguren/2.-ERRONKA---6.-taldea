---
layout: page
title: Sistemak
---
# Sarrera

Proiektu honen helbiri nagusia enpresaren beharrei erantzuten dien azpiegitura teknologiko fidagarria diseinatzea eta zabaltzea izan da. Horretarako, birtualizazio-ingurune desberdinak landu dira, bai ISARD plataforman bai VirtualBox erabiliz, zerbitzarien oinarrizko arkitektura eraikitzeko. Fase honetan arreta berezia jarri da hasierako konfigurazioan eta sistemen prestaketan; izan ere, oinarri horren sendotasunaren araberakoa da ondoren ezarri diren zerbitzu guztien funtzionamendu zuzena.

# Windows Server Konfigurazioa

Lehenik eta behin, zerbitzariaren oinarrizko sistema hedatzeko urratsak eman dira VirtualBox birtualizazio-ingurunean. Zeregin horretarako, Windows Server 2022 edizioa hautatu da sistema eragile gisa, egonkortasuna eta segurtasun-ezaugarri aurreratuak eskaintzen dituelako. Makina birtuala sortu eta behar bezala identifikatzeko, Windows Server - 2. Erronka izena esleitu zaio, geroko kudeaketa lanetan erraz bereizteko.

![1. irudia](imgdoc/sistemak/irudia-1.png)

Behin makina birtualaren oinarrizko datuak zehaztuta, sistema eragilearen errendimendu egokia bermatzeko beharrezko hardware birtualaren baliabideak esleitu dira. Zehazki, 6000 MB-ko (6 GB inguru) RAM memoria eta 4 prozesadore-nukleo (CPU) konfiguratu dira.

![2. irudia](imgdoc/sistemak/irudia-2.png)

Ondoren, biltegiratze atala prestatzeko, disko gogor birtual berri bat sortu da VDI (VirtualBox Disk Image) formatuan. Diskoari 60,00 GB-ko tamaina eman zaio.

![3. irudia](imgdoc/sistemak/irudia-3.png)

Hurrengo urratsean, zerbitzarian RAID 5 sistema bat ezartzeko beharrezkoak diren 3 disko gogor birtual berri sortu ditugu. Hiru unitateek parametro berdinak dituzte: 20,00 GB-ko edukiera eta VDI formatua.

![4. irudia](imgdoc/sistemak/irudia-4.png)

Diskoen sorrerari amaiera emateko, babeskopiak eta WSUS eguneratzeak gordetzeko beste disko birtual bat gehitu diogu zerbitzariari. 50,00 GB-ko tamaina eman zaio VDI formatuan.

![5. irudia](imgdoc/sistemak/irudia-5.png)

Biltegiratze-unitate guztiak sortu ondoren, makina birtualaren SATA kontrolagailura konektatu dira, hasierako instalaziorako eta geroko konfigurazioetarako prest gera daitezen. Azken egitura horrela geratu da:

![6. irudia](imgdoc/sistemak/irudia-6.png)









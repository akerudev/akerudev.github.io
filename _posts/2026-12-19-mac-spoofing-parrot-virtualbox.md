---
layout: post
title: "Oltre il MAC Address: Anonimato su Parrot OS in VirtualBox con VPN"
description: "Guida pratica al MAC spoofing su Parrot OS in VirtualBox, differenze critiche tra NAT e Bridge con VPN host su Windows 11 e limiti reali per la privacy."
tags: ["cybersecurity", "parrot-os", "virtualbox", "vpn", "privacy", "networking"]
---

# Oltre il MAC Address: Anonimato su Parrot OS in VirtualBox con VPN

Quando si muovono i primi passi nella cybersecurity o nella tutela della privacy, una delle prime operazioni che si imparano è il **MAC spoofing**. Su un ambiente come **Windows 11 + VPN + VirtualBox con Parrot OS**, però, modificare l'indirizzo MAC della macchina virtuale è utile per test di rete e igiene locale, ma **da solo non rende anonimi su Internet**.

Il motivo è architetturale: il MAC address opera a **Livello 2 (Data Link)** del modello OSI. Si ferma al primo router (o, in una VM in NAT, all'hypervisor stesso) e non viaggia mai verso i siti web o i server remoti.

In questo articolo vediamo **come cambiare il MAC address su Parrot OS** e, soprattutto, **a quali errori di rete fare davvero attenzione** per non compromettere l'anonimato.

---

## 1. Come cambiare il MAC address su Parrot OS

Puoi modificare l'indirizzo MAC in due modi: a runtime da terminale con `macchanger`, oppure direttamente dalle impostazioni di VirtualBox prima dell'avvio.

### Metodo A: Da terminale con `macchanger`

1. **Identifica il nome dell'interfaccia di rete** (solitamente `eth0` o `enp0s3`):
   ```bash
   ip a
   ```

2. **Disattiva temporaneamente l'interfaccia** (sostituisci `enp0s3` con il nome della tua):
   ```bash
   sudo ip link set dev enp0s3 down
   ```

3. **Assegna un nuovo indirizzo MAC**:
   * Per un MAC completamente casuale:
     ```bash
     sudo macchanger -r enp0s3
     ```
   * Per un MAC casuale ma appartenente a un produttore reale (meno anomalo in un'analisi di rete):
     ```bash
     sudo macchanger -a enp0s3
     ```

4. **Riattiva l'interfaccia**:
   ```bash
   sudo ip link set dev enp0s3 up
   ```

5. **Verifica la modifica**:
   ```bash
   macchanger -s enp0s3
   ```

> **Nota sulla persistenza:** `macchanger` agisce solo fino al riavvio successivo. Per rendere la randomizzazione persistente su Parrot OS puoi usare `nm-connection-editor`, aprire la tua connessione **Ethernet** e impostare **Cloned MAC address** su `Random` o `Stable`.

### Metodo B: Dalle impostazioni di VirtualBox

Con Parrot OS **spento**:
1. Vai su **Impostazioni → Rete → Scheda 1 → Avanzate**.
2. Accanto al campo **Indirizzo MAC**, clicca sull'icona di rigenerazione per assegnare un nuovo MAC virtuale alla scheda.

---

## 2. Sicurezza reale: i rischi nella configurazione Windows 11 + VPN + VirtualBox

Quando l'obiettivo è la privacy, gli errori più pericolosi non riguardano il MAC address, ma il modo in cui il traffico esce dalla macchina virtuale.

### NAT vs. Scheda con Bridge (Il punto critico)

* **Modalità NAT (Consigliata con VPN sull'host):**
  Il traffico di Parrot OS passa tipicamente attraverso lo stack di rete di Windows 11 e viene instradato nella VPN attiva sull'host. In questo scenario il MAC address cambiato dentro Parrot OS resta isolato nella rete virtuale di VirtualBox e non esce nemmeno verso il router di casa.
* **Modalità Scheda con Bridge (Attenzione!):**
  Parrot OS si collega direttamente al router di casa come un dispositivo fisico indipendente. Questo **bypassa completamente la VPN attiva su Windows 11**, esponendo il tuo vero indirizzo IP pubblico. In modalità Bridge il MAC spoofing ha effetto sulla LAN, ma per proteggere il traffico esterno è obbligatorio attivare una VPN direttamente *dentro* Parrot OS.

### DNS Leak e traffico IPv6

Anche utilizzando la modalità NAT sotto VPN, verifica sempre che:
* Le richieste DNS della VM non finiscano ai server del tuo ISP (**DNS Leak**).
* Il traffico **IPv6** non esca allo scoperto se la VPN di Windows non lo gestisce o non lo blocca.

Per un controllo rapido su Parrot OS puoi interrogare l'IP pubblico visto dall'esterno:
```bash
curl ifconfig.me
```
e confrontarlo con quello della tua VPN (puoi completare il test visitando servizi come `dnsleaktest.com`).

### Browser Fingerprinting e abitudini d'uso

Risoluzione dello schermo, font installati, fuso orario, lingua di sistema e cookie identificano un utente molto più efficacemente di un indirizzo MAC. Inoltre, accedere a un qualsiasi account personale già utilizzato fuori dalla VM annulla istantaneamente qualsiasi sforzo di anonimato.

---

## 3. Checklist veloce prima di iniziare

- [ ] Modalità di rete di VirtualBox impostata su **NAT** (oppure VPN dedicata attiva *dentro* Parrot OS se usi Bridge).
- [ ] Indirizzo IP pubblico verificato dentro la VM (deve corrispondere al server VPN, non alla tua linea di casa).
- [ ] Assenza di **DNS Leak** e **WebRTC Leak** confermata.
- [ ] Traffico **IPv6** coperto dalla VPN o disabilitato nella VM.
- [ ] Nessun login effettuato su account personali o servizi collegati alla tua identità reale.

---

## Conclusioni

Cambiare il MAC address su Parrot OS in VirtualBox è un ottimo esercizio per comprendere il funzionamento delle interfacce di rete su Linux e proteggere la propria impronta in una rete locale. Per un anonimato reale su Internet, però, la priorità assoluta resta una configurazione di rete coerente (NAT vs Bridge), l'assenza di leak e la gestione attenta del browser e delle proprie abitudini operative.
Se stai iniziando anche tu, spero ti sia utile sapere che si può partire da poco: io sono partito da un attacco di prova e da una ricerca.

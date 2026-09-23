---
layout: post
title: "Come si scrive un articolo"
description: "Articolo di esempio: mostra titoli, elenchi, codice e citazioni con lo stile del sito. Cancellalo quando pubblichi il primo vero."
tags: [guida]
---

# Come Costruire un Laboratorio di Cybersecurity Domestico

Costruire un laboratorio di cybersecurity domestico è il passaggio fondamentale per chiunque voglia studiare le vulnerabilità, testare tool di network scanning e sviluppare script personalizzati in un ambiente sicuro e isolato. Un home lab permette di simulare scenari reali e complessi senza mettere a rischio l'infrastruttura di rete principale.

---

## 1. L'Ecosistema Hardware e gli Hypervisor

La flessibilità è alla base di un buon laboratorio. Spesso i setup più performanti sfruttano architetture ibride per garantire la massima compatibilità con diversi sistemi operativi e scenari di attacco.

L'utilizzo di un ambiente misto, con macchine host basate su architettura ARM (come i chip Apple Silicon moderni) affiancate a macchine host Windows, permette di coprire ogni necessità di virtualizzazione. Per gestire questo livello si integrano tre tecnologie principali:

* **VMware Fusion / Workstation:** Ottimizzato per far girare fluidamente macchine virtuali complesse.
* **VirtualBox:** La soluzione open-source d'elezione per il deployment rapido di macchine su vari host.
* **Docker:** Indispensabile per la containerizzazione. Permette di lanciare al volo servizi web vulnerabili, database SQL da testare o applicazioni isolate senza il peso (e il consumo di risorse) di un intero sistema operativo.

---

## 2. Architettura di Rete e Segmentazione

Un laboratorio efficace non è un semplice insieme di macchine, ma una rete strutturata. Il cuore del traffico deve passare attraverso un firewall dedicato per isolare le diverse zone operative.

Installando **pfSense** come appliance virtuale, è possibile segmentare la rete in diverse VLAN. Questa separazione rigida tra la subnet dell'attaccante e quella delle macchine target garantisce un controllo totale sui pacchetti in transito. Avere un punto di osservazione privilegiato sul traffico è vitale quando si scrivono script in Python (sfruttando librerie come *Scapy*) per testare tecniche di ARP cache poisoning o per analizzare anomalie a basso livello.

---

## 3. Le Macchine: Attacco, Difesa e Target

L'architettura interna richiede un bilanciamento tra strumenti di attacco e sistemi di monitoraggio:

* **Il comparto offensivo:** **Kali Linux** o **Parrot OS** sono i sistemi operativi centrali per le operazioni. Configurati all'interno della loro VLAN, forniscono l'accesso immediato a *Nmap* per il port scanning, *Burp Suite* per l'intercettazione del traffico web e *Gobuster* per l'enumerazione delle directory.
* **Le macchine target:** Sistemi Ubuntu o Windows Server non aggiornati (o macchine come *Metasploitable*) fungono da bersagli per la fase di exploitation. Includere macchine deliberatamente vulnerabili è il modo migliore per testare vulnerabilità reali documentate (CVE).
* **Il comparto difensivo e i Log:** Il laboratorio serve anche a capire come un attacco appare agli occhi dei difensori. Integrare una piattaforma di monitoraggio (SIEM) come **Wazuh** o **Splunk** permette di fare log auditing avanzato. È l'ambiente perfetto per testare tool di difesa custom, come ad esempio script Python progettati per analizzare i log del firewall, identificare pattern di attacco ed eseguire automaticamente il blocco degli IP malevoli.

---

## 4. Gestione della Conoscenza

In un ambiente tecnico denso, la documentazione è importante quanto il codice. L'output dei comandi `curl`, l'analisi del codice sorgente e la configurazione delle regole del firewall devono essere archiviati in modo logico. 

Organizzare gli appunti e gli snippet in un vault locale basato su Markdown, come **Obsidian** o **Joplin**, permette di catalogare le procedure di penetrazione in cartelle ordinate, creando una base di conoscenza personale che cresce parallelamente alle proprie competenze.

## Immagini

Metti le immagini in `assets/img/` e richiamale così:

![Logo AkeruDev]({{ '/assets/img/logo.png' | relative_url }})

---
layout: post
title: "I miei primi passi con Splunk"
description: "Perché ho scelto Splunk per il mio laboratorio e cosa ho visto nei log dopo il primo attacco simulato."
---

Questo è il primo articolo del mio diario e parla di una cosa che sto imparando adesso: Splunk. Sono ancora all'inizio, quindi non aspettarti una guida da esperto. È il racconto di quello che ho provato e di quello che ho capito finora.

## Perché Splunk

Splunk è un programma che raccoglie i log, cioè le tracce che computer e programmi lasciano di tutto quello che succede, e ti permette di cercarci dentro. In un SOC è lavoro di tutti i giorni: qualcuno guarda i log per capire se sta succedendo qualcosa di strano.

Esistono anche alternative gratuite, ma ho scelto Splunk perché è uno degli strumenti più usati nelle aziende. Se l'obiettivo è lavorare in un SOC, mi sembra giusto imparare quello che si trova davvero sul lavoro.

## Il mio laboratorio

Lo uso nel mio laboratorio casalingo: una macchina Kali Linux da cui "attacco" e una macchina Ubuntu che fa da bersaglio e dove gira anche Splunk. Attacco solo macchine mie, dentro il laboratorio, perché è l'unico modo corretto di fare pratica.

Con l'aiuto del mio secondo cervello, Claude Code, ho cominciato a guardare anche i log di Windows.

## La prima soddisfazione

Ho attaccato la macchina Ubuntu partendo da Kali. Poi sono andato su Splunk e, usando i filtri di ricerca, ho ritrovato nei log le tracce di quello che avevo appena fatto.

Vedere con i miei occhi che un'azione "da attaccante" lascia segni leggibili dall'altra parte è stato il momento in cui ho capito perché il SOC mi piace tanto: da una parte provi a entrare, dall'altra impari a riconoscere come ci si accorge di chi ci prova.

## Cosa è difficile

All'inizio c'è moltissima roba da guardare, e la vera sfida è imparare a filtrare: capire cosa cercare e cosa ignorare. Gli strumenti sono tanti e cambiano in fretta, e non è ancora semplice starci dietro.

## E adesso

Il prossimo passo è imparare a scrivere ricerche tutte mie, portare in Splunk più tipi di log e raccontare qui quello che trovo.

Se stai iniziando anche tu, spero ti sia utile sapere che si può partire da poco: io sono partito da un attacco di prova e da una ricerca.

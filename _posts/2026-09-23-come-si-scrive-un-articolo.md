---
layout: post
title: "Come si scrive un articolo"
description: "Articolo di esempio: mostra titoli, elenchi, codice e citazioni con lo stile del sito. Cancellalo quando pubblichi il primo vero."
tags: [guida]
---

Questo è un articolo di prova. Serve a vedere come appare ogni elemento con lo stile del sito: quando pubblichi il tuo primo articolo vero, cancella questo file da `_posts`.

## Un titolo di sezione

Il testo normale si scrive così, a paragrafi separati da una riga vuota. Puoi mettere il **grassetto**, il *corsivo* e un [link](https://www.acn.gov.it/).

### Un sottotitolo

- un elenco puntato
- con più voci
- anche lunghe, se servono

1. oppure numerato
2. quando l'ordine conta

## Codice

Il codice in riga si scrive tra apici inversi, come `nmap -sV`. Per un blocco intero:

```bash
nmap -sC -sV -oN scan.txt 10.10.10.5
```

## Citazioni e tabelle

> Una citazione, per esempio un passaggio della direttiva NIS2.

| Porta | Servizio | Note          |
|-------|----------|---------------|
| 22    | SSH      | solo da VPN   |
| 443   | HTTPS    | reverse proxy |

## Immagini

Metti le immagini in `assets/img/` e richiamale così:

![Logo AkeruDev]({{ '/assets/img/logo.png' | relative_url }})

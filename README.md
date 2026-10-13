
# AkeruDev
 
Il mio diario di bordo sulla cybersecurity: ho ripreso a studiare informatica a 53 anni e adesso punto al SOC (Security Operation Center). Qui racconto cosa imparo, cosa costruisco nel mio laboratorio e cosa sbaglio lungo la strada.
 
Sito online: **https://akerudev.github.io**
 
## Di cosa parla
 
- La mia storia: come e perché ho ricominciato a studiare.
- Il laboratorio: un lab casalingo per allenarmi (firewall, macchine Windows e Linux, Splunk per i log).
- Sfide e CTF risolte, raccontate passo per passo.
- Articoli di approfondimento, uno alla volta.
## Come è fatto il sito
 
Sito statico costruito con [Jekyll](https://jekyllrb.com/) e pubblicato con GitHub Pages. Nessun tracciamento e nessuna libreria esterna: font, stile e immagini sono tutti nel repository, e la pagina usa una Content Security Policy restrittiva.
 
```
_config.yml      impostazioni del sito e link ai profili
_layouts/        struttura comune delle pagine
_posts/          gli articoli (ogni file diventa /articoli/titolo/)
assets/          stile, font, immagini
index.html       la home page
```
 
## Come aggiungere un articolo
 
Crea in `_posts/` un file chiamato `AAAA-MM-GG-titolo.md` con in cima questa intestazione:
 
```
---
layout: post
title: "Titolo dell'articolo"
description: "Una frase che lo riassume."
tags: [lab]
---
```
 
Poi scrivi il testo sotto, in Markdown. Con il tag `lab` l'articolo compare anche nella sezione del laboratorio.
 
## Contatti
 
- GitHub: [akerudev](https://github.com/akerudev)
- LinkedIn: [alepassero](https://www.linkedin.com/in/alepassero)
## Licenza
 
Testi e contenuti: tutti i diritti riservati, salvo diversa indicazione. Se vuoi citare o riusare qualcosa, scrivimi.

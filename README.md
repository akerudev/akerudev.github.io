
# AkeruDev

Sito personale di sicurezza informatica: articoli, laboratori e appunti di studio su hacking etico e normative, scritti da studente di informatica per chi studia sicurezza e per le PMI italiane.

**Online:** https://akerudev.github.io

## Com'è fatto

- 

## Struttura

- 
## Sicurezza

Un sito statico ha pochissimo da attaccare: non c'è un server mio, né un database, né login. Il punto che resta è l'account GitHub che lo pubblica, e per questo ho adottato queste misure:

- 

### Limiti

- GitHub Pages non permette di impostare header HTTP personalizzati: `X-Frame-Options`, `frame-ancestors` e `Permissions-Policy` non si possono configurare. Il rischio su un sito senza login né moduli è basso, ma esiste.
- Il sito dipende da GitHub come infrastruttura.

## Crediti

Contenuti e codice: AkeruDev (Alessandro Passero)


# AkeruDev

Sito personale di sicurezza informatica: articoli, laboratori e appunti di studio su hacking etico e normative, scritti da studente di informatica per chi studia sicurezza e per le PMI italiane.

**Online:** https://akerudev.github.io

## Com'è fatto

- Sito statico costruito con **Jekyll** e pubblicato con **GitHub Pages** dal ramo `main`.
- Grafica a tema Commodore 64, scritta a mano in puro **HTML e CSS**.
- Nessun JavaScript, nessun cookie, nessun tracciamento, nessun modulo.
- Font (Press Start 2P e VT323, licenza OFL) e immagini sono serviti dal sito stesso.

## Struttura

- `_posts/`: gli articoli, un file Markdown ciascuno (`AAAA-MM-GG-titolo.md`).
- `_layouts/` e `_includes/`: layout delle pagine, header e footer.
- `assets/`: CSS, font e immagini.
- `_config.yml`: indirizzo del sito e link social.
- `privacy.md`: informativa sul sito.

## Sicurezza

Un sito statico ha pochissimo da attaccare: non c'è un server mio, né un database, né login. Il punto che resta è l'account GitHub che lo pubblica, e per questo ho adottato queste misure:

- **Content Security Policy** molto restrittiva nell'`<head>` (`default-src 'none'`): il browser accetta solo stili, immagini e font del sito stesso, e nessuno script.
- **Nessuna risorsa di terze parti**, quindi nessun IP dei visitatori inviato ad altri e nessun cookie banner.
- **HTTPS forzato** su GitHub Pages.
- **Ruleset sul ramo `main`**: nessuna cancellazione e nessun force push.
- **Secret scanning con push protection** e **Dependabot alerts** attivi.
- Link esterni con `rel="noopener noreferrer"`.

### Limiti

- GitHub Pages non permette di impostare header HTTP personalizzati: `X-Frame-Options`, `frame-ancestors` e `Permissions-Policy` non si possono configurare. Il rischio su un sito senza login né moduli è basso, ma esiste.
- Il sito dipende da GitHub come infrastruttura.

## Crediti

Contenuti e codice: AkeruDev (Alessandro Passero)

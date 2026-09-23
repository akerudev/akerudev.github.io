# AkeruDev: sito per GitHub Pages

Sito statico costruito con Jekyll, il generatore che GitHub Pages esegue da solo:
non devi installare niente sul tuo computer.

## Messa online (una volta sola)

1. Crea un repository su GitHub. Se lo chiami `TUO-UTENTE.github.io` il sito sarà su
   `https://TUO-UTENTE.github.io`; con un altro nome finirà su `https://TUO-UTENTE.github.io/NOME-REPO`.
2. Carica tutto il contenuto di questa cartella (compresa `.well-known`, che è nascosta).
3. Apri `_config.yml` e sistema `url`, `baseurl` e i link in `social`.
4. Nel repository: **Settings → Pages → Build and deployment → Deploy from a branch**,
   ramo `main`, cartella `/ (root)`.
5. Sempre in Settings → Pages spunta **Enforce HTTPS**.

Dopo uno o due minuti il sito è online. Ogni volta che fai un commit, GitHub lo ricostruisce.

## Scrivere un articolo

Crea un file nella cartella `_posts` con questo nome:

    AAAA-MM-GG-titolo-con-trattini.md

Per esempio `2026-10-01-zero-trust-per-le-pmi.md`. Il file inizia così:

    ---
    layout: post
    title: "Zero Trust per le PMI"
    description: "Una frase che riassume l'articolo: appare nella card e su LinkedIn."
    tags: [zero trust, pmi]
    ---

    Da qui in giù scrivi il testo in Markdown.

Fai il commit e l'articolo compare da solo nella home (gli ultimi 4) e in `/articoli/`,
con il suo numero di riga BASIC. L'indirizzo sarà `/articoli/zero-trust-per-le-pmi/`.

Puoi farlo anche dal browser: nel repository apri `_posts`, clicca **Add file → Create new file**,
incolla, e fai **Commit changes**.

Per vedere come si formattano titoli, elenchi, codice, tabelle e immagini guarda
`_posts/2026-09-23-come-si-scrive-un-articolo.md`. Quando pubblichi il primo articolo vero, cancellalo.

Immagini: mettile in `assets/img/` e richiamale con
`![descrizione]({{ '/assets/img/nome.png' | relative_url }})`.

Bozze: un file con la data nel futuro non viene pubblicato finché quella data non arriva
(al primo commit successivo). In alternativa aggiungi `published: false` nell'intestazione.

## Cose da personalizzare

- `_config.yml`: indirizzo del sito e link social
- `privacy.md`: nome del titolare, email e data
- `.well-known/security.txt`: email di contatto e `Canonical` con il tuo dominio
  (va rinnovato prima della data `Expires`)
- `index.html`: testi della home e voci del laboratorio

## Sicurezza: come è fatto

- **Nessuna risorsa esterna.** Font (licenza OFL, in `assets/fonts`) e immagini sono sul sito.
  Niente Google Fonts, quindi niente IP dei visitatori inviati a terzi e nessun cookie banner.
- **Nessun JavaScript.** Il cursore lampeggia con il solo CSS.
- **Content Security Policy** molto stretta nel `<head>` di `_layouts/default.html`:
  il browser accetta solo stili, immagini e font dal sito stesso, e nessuno script.
  Se un giorno incolli un embed di YouTube o un'immagine esterna in un articolo, verrà bloccato:
  è voluto. Usa un link oppure allarga la policy solo per quel dominio.
  Anche l'allineamento delle colonne nelle tabelle Markdown (`:---:`) viene ignorato,
  perché Kramdown lo scrive come stile inline.
- **`security.txt`** in `/.well-known/` per chi vuole segnalarti una vulnerabilità.

## Sicurezza: cosa resta fuori dal file

GitHub Pages non permette di impostare header HTTP personalizzati: `X-Frame-Options`,
`frame-ancestors` e `Permissions-Policy` non si possono mettere via `<meta>`.
Se ti servono, metti Cloudflare davanti al sito (piano gratuito, regole "Transform").
Il rischio di clickjacking su un sito senza moduli né login è comunque basso.

Il vero punto d'attacco è il tuo account GitHub: chi entra lì modifica il sito.
Attiva l'autenticazione a due fattori (meglio una passkey o una chiave fisica),
e se usi un dominio tuo **verificalo** in Settings → Pages dell'account,
per evitare che qualcun altro lo agganci a un suo repository (domain takeover).

Controllo finale consigliato, dopo la pubblicazione: Mozilla Observatory
(`developer.mozilla.org/observatory`) e `securityheaders.com`.

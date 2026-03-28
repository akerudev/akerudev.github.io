// Funzione di encoding/escape
const escapeHTML = (str) => {
    if (!str) return "";
    const p = document.createElement('p');
    p.textContent = str; // textContent esegue l'encoding automatico
    return p.innerHTML;
};
document.addEventListener('DOMContentLoaded', function () {
    const container = document.getElementById('blog-container');
    if (!container) return; // Evita errori se la sezione blog non esiste nella pagina

    // Funzione rapida per sanificare il testo ed evitare XSS
    const escapeHTML = (str) => {
        const p = document.createElement('p');
        p.textContent = str;
        return p.innerHTML;
    };

    let html = '';
    let articoliDaMostrare = [];

    // Logica di selezione articoli (Ordine: [1], [0], [2])
    if (typeof articoliBlog !== 'undefined' && articoliBlog.length >= 3) {
        articoliDaMostrare = [articoliBlog[1], articoliBlog[0], articoliBlog[2]];
    } else if (typeof articoliBlog !== 'undefined') {
        articoliDaMostrare = articoliBlog.slice(0, 3);
    }

    articoliDaMostrare.forEach((articolo, index) => {
        if (!articolo) return;

        const isCenter = index === 1;
        const extraStyle = isCenter ? 'border-color: var(--accent-primary); transform: scale(1.05); z-index: 10;' : '';
        const buttonStyle = isCenter ? 'btn-primary' : 'btn-primary-outline';

        html += `
            <div class="service-card glass-panel animate-on-scroll is-visible"
                 style="--delay: ${index + 1}; display: flex; flex-direction: column; justify-content: space-between; padding: 2.5rem; ${extraStyle}">
                <div>
                    <h3 style="color: var(--accent-primary); font-size: 1.5rem; margin-bottom: 0.5rem;">
                        ${escapeHTML(articolo.titolo)}
                    </h3>
                    <div style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 1rem;">
                        ${escapeHTML(articolo.data)}
                    </div>
                    <p style="color: var(--text-secondary); margin-bottom: 2rem;">
                        ${escapeHTML(articolo.riassunto)}
                    </p>
                </div>
                <a href="${encodeURI(articolo.link)}" 
                   target="_blank" 
                   rel="noopener noreferrer" 
                   class="btn ${buttonStyle} w-100" 
                   style="text-align: center;">
                   Leggi Articolo
                </a>
            </div>
        `;
    });

    container.innerHTML = html;
});

// Site statique : toutes les pages sont prérendues en HTML au build
// (contenu visible sans JavaScript, indispensable pour le référencement et les aperçus de liens).
export const prerender = true

// URL avec barre oblique finale (/lcid/, /lcid/mentions-legales/) : chaque page est écrite
// dans son propre dossier index.html, ce que GitHub Pages sert sans redirection.
export const trailingSlash = 'always'

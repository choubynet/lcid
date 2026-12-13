import adapter from '@sveltejs/adapter-static'

// Sous-chemin de déploiement (ex. /lcid sur GitHub Pages), vide pour un domaine dédié.
const base = process.env.BASE_PATH || ''

// Origine publique du site, utilisée pour les URL absolues (Open Graph, canonical) au prérendu.
const origin = process.env.SITE_ORIGIN || 'https://www.lci-developpements.fr'

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		paths: {
			base,
			// Chemins absolus (/lcid/...) plutôt que relatifs (./...) dans le HTML prérendu,
			// pour que `base` reste exploitable dans les URL Open Graph.
			relative: false
		},
		prerender: {
			origin
		},
		adapter: adapter({
			// Page de secours pour les URL inconnues (servie automatiquement par GitHub Pages).
			// Ne pas utiliser 'index.html' : elle écraserait la page d'accueil prérendue.
			fallback: '404.html'
		})
	}
}

export default config

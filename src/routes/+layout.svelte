<script>
	import { base } from '$app/paths'
	import { page } from '$app/state'
	import '../app.css'
	import Navbar from '$lib/components/Navbar.svelte'
	import Footer from '$lib/components/Footer.svelte'

	const defaultTitle = 'LCID - Informatique et Développement'
	const defaultDescription =
		'LCID Informatique - Solutions de gestion transport et logistique depuis 30 ans. Exploitation, facturation, traçabilité.'

	// Une page peut fournir son propre titre/description via le `load` de son +page.js
	const title = $derived(page.data.title ?? defaultTitle)
	const description = $derived(page.data.description ?? defaultDescription)

	// URL absolues (origine fixée par kit.prerender.origin au build)
	const pageUrl = $derived(`${page.url.origin}${page.url.pathname}`)
	const ogImage = $derived(`${page.url.origin}${base}/images/iStock-1198082588.jpg`)
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={pageUrl} />
	<link rel="icon" href="{base}/images/logo.jpg" />

	<!-- Aperçu de lien (WhatsApp, LinkedIn, Facebook, ...) -->
	<meta property="og:type" content="website" />
	<meta property="og:locale" content="fr_FR" />
	<meta property="og:site_name" content="LCID Informatique" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={pageUrl} />
	<meta property="og:image" content={ogImage} />
	<meta property="og:image:width" content="1920" />
	<meta property="og:image:height" content="1280" />
	<meta property="og:image:alt" content="Camion de transport sur la route" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={ogImage} />
</svelte:head>

<Navbar />

<main>
	<slot />
</main>

<Footer />

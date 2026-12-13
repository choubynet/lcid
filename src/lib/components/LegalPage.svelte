<script>
	import { resolve } from '$app/paths'

	/** Gabarit commun des pages légales (mentions légales, politique de confidentialité). */
	let { title, updated = '', children } = $props()
</script>

<article class="legal">
	<div class="legal-container">
		<a href={resolve('/')} class="back-link">← Retour à l'accueil</a>
		<h1>{title}</h1>
		{#if updated}
			<p class="meta">Dernière mise à jour : {updated}</p>
		{/if}
		{@render children()}
	</div>
</article>

<style>
	.legal {
		/* 70px = hauteur de la barre de navigation fixe */
		padding: calc(70px + 3rem) 2rem 5rem;
		background: var(--bg-white);
	}

	.legal-container {
		max-width: 48rem;
		margin: 0 auto;
	}

	.back-link {
		display: inline-block;
		margin-bottom: 2rem;
		color: var(--primary);
		text-decoration: none;
		font-weight: 600;
	}

	.back-link:hover {
		text-decoration: underline;
	}

	h1 {
		font-size: clamp(1.75rem, 4vw, 2.5rem);
		color: var(--text-main);
		margin-bottom: 0.25rem;
	}

	.meta {
		color: var(--text-light);
		font-size: 0.95rem;
		margin-bottom: 2rem;
	}

	/* Le contenu est fourni par la page appelante : styles globaux limités à .legal */
	.legal :global(h2) {
		font-size: 1.25rem;
		color: var(--primary);
		margin: 2.5rem 0 0.75rem;
		padding-top: 1.25rem;
		border-top: 1px solid #eee;
	}

	.legal :global(p),
	.legal :global(li) {
		line-height: 1.7;
		margin-bottom: 1rem;
	}

	.legal :global(ul) {
		padding-left: 1.5rem;
		margin-bottom: 1rem;
	}

	.legal :global(a) {
		color: var(--primary);
	}

	.legal :global(.table-wrap) {
		overflow-x: auto;
		margin: 1rem 0 1.5rem;
	}

	.legal :global(table) {
		border-collapse: collapse;
		width: 100%;
		min-width: 36rem;
		font-size: 0.95rem;
	}

	.legal :global(th),
	.legal :global(td) {
		border: 1px solid #ddd;
		padding: 0.6rem 0.75rem;
		text-align: left;
		vertical-align: top;
	}

	.legal :global(th) {
		background: var(--bg-light);
	}

	@media (max-width: 768px) {
		.legal {
			padding: calc(70px + 2rem) 1.25rem 3rem;
		}
	}
</style>

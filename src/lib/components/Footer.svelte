<script>
	import { resolve } from '$app/paths'
</script>

<footer class="footer">
	<div class="container footer-content">
		<div class="footer-logo">LCID Informatique</div>
		<div class="footer-links">
			<a href={resolve('/#home')}>Accueil</a>
			<a href={resolve('/#products')}>Solutions</a>
			<a href={resolve('/#services')}>Services</a>
			<a href={resolve('/#contact')}>Contact</a>
		</div>
		<div class="footer-legal">
			<a href={resolve('/mentions-legales/')}>Mentions légales</a>
			<span aria-hidden="true">·</span>
			<a href={resolve('/politique-de-confidentialite/')}>Politique de confidentialité</a>
		</div>
		<p class="copyright">© {new Date().getFullYear()} LCID Informatique - Tous droits réservés.</p>
	</div>
</footer>

<style>
	.footer {
		background-color: #222;
		color: #fff;
		padding: 3rem 0;
	}

	.footer-content {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 1.5rem;
	}

	.footer-logo {
		font-weight: 800;
		font-size: 1.5rem;
		letter-spacing: 2px;
	}

	.footer-links {
		display: flex;
		gap: 1.5rem;
		flex-wrap: wrap;
		justify-content: center;
	}

	.footer-links a {
		color: #aaa;
		text-decoration: none;
		transition: color 0.2s;
	}

	.footer-links a:hover {
		color: white;
	}

	.footer-legal {
		display: flex;
		gap: 0.75rem;
		flex-wrap: wrap;
		justify-content: center;
		font-size: 0.85rem;
		color: #666;
	}

	.footer-legal a {
		color: #888;
		text-decoration: none;
		transition: color 0.2s;
	}

	.footer-legal a:hover {
		color: white;
		text-decoration: underline;
	}

	.copyright {
		color: #666;
		font-size: 0.9rem;
	}
</style>

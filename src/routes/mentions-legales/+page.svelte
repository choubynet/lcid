<script>
	import { resolve } from '$app/paths'
	import LegalPage from '$lib/components/LegalPage.svelte'
</script>

<LegalPage title="Mentions légales">
	<p>
		Conformément à la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l’économie numérique,
		voici les informations relatives à l’éditeur et à l’hébergeur de ce site.
	</p>

	<h2>Éditeur du site</h2>
	<p>
		<strong>LCID</strong><br />
		6 impasse la Mière du Bas, La Graverie<br />
		14350 Souleuvre en Bocage, France<br />
		SIRET : 403 311 731 00067<br />
		RCS : 403 311 731 R.C.S. Caen<br />
		TVA intracommunautaire : FR 79 403 311 731<br />
		Numéro de déclaration d’activité de formation : 28140299914, enregistré auprès du préfet de la région
		Normandie (cet enregistrement ne vaut pas agrément de l’État)<br />
		Téléphone : <a href="tel:+33475234552">(+33) 4.75.23.45.52</a><br />
		E-mail : <a href="mailto:contact@lci-developpements.fr">contact@lci-developpements.fr</a>
	</p>

	<h2>Directeur de la publication</h2>
	<p>M. Laurent Choubrac</p>

	<h2>Hébergement</h2>
	<p>
		DINAO SARL<br />
		307, chemin de la Marine, 83110 Sanary-sur-Mer, France<br />
		Téléphone : +33 (0)4 84 250 220<br />
		<a href="https://dinao.com" target="_blank" rel="external noopener noreferrer">dinao.com</a>
	</p>

	<h2>Propriété intellectuelle</h2>
	<p>
		L’ensemble du contenu de ce site (textes, images, logos, structure) est la propriété de LCID ou
		de ses partenaires et est protégé par le droit de la propriété intellectuelle. Toute
		reproduction, représentation ou diffusion, totale ou partielle, sans autorisation écrite
		préalable est interdite. Les logos et marques des clients et partenaires cités appartiennent à
		leurs propriétaires respectifs.
	</p>

	<h2>Données personnelles</h2>
	<p>
		Les informations transmises via le formulaire de contact sont utilisées uniquement pour répondre
		à votre demande. L’acheminement des messages du formulaire est assuré par le prestataire
		Formspree. Pour en savoir plus sur le traitement de vos données et vos droits, consultez notre
		<a href={resolve('/politique-de-confidentialite/')}>Politique de confidentialité</a>.
	</p>

	<h2>Cookies</h2>
	<p>Ce site n’utilise aucun cookie nécessitant votre consentement.</p>

	<h2>Crédits</h2>
	<p>Photographie d’en-tête : iStock, utilisée sous licence.</p>
</LegalPage>

<script>
	import { resolve } from '$app/paths'
	import LegalPage from '$lib/components/LegalPage.svelte'
</script>

<LegalPage title="Politique de confidentialité" updated="10/12/2026">
	<p>
		LCID attache de l’importance à la protection de vos données personnelles. Cette page explique
		quelles données nous collectons, pourquoi, combien de temps nous les conservons et comment
		exercer vos droits, conformément au Règlement (UE) 2016/679 (RGPD) et à la loi Informatique et
		Libertés.
	</p>

	<h2>1. Qui est responsable de vos données ?</h2>
	<p>
		<strong>LCID</strong>, 6 impasse la Mière du Bas, La Graverie, 14350 Souleuvre en Bocage<br />
		SIRET : 403 311 731 00067 – Numéro de déclaration d’activité : 28140299914<br />
		Représentée par M. Laurent Choubrac<br />
		Contact pour toute question sur vos données :
		<a href="mailto:rgpd@lci-developpements.fr">rgpd@lci-developpements.fr</a>
	</p>
	<p>
		Nous n’avons pas désigné de délégué à la protection des données (DPO). Les demandes sont
		traitées par le contact ci-dessus.
	</p>

	<h2>2. Quelles données, pourquoi et sur quelle base ?</h2>
	<div class="table-wrap">
		<table>
			<thead>
				<tr><th>Finalité</th><th>Données</th><th>Base légale</th><th>Conservation</th></tr>
			</thead>
			<tbody>
				<tr>
					<td>Devis, relation commerciale, réponse à vos demandes (site, e-mail, téléphone)</td>
					<td>Identité, fonction, entreprise, coordonnées professionnelles, message</td>
					<td>Mesures précontractuelles, intérêt légitime</td>
					<td>3 ans après le dernier contact si aucune formation n’est réalisée</td>
				</tr>
				<tr>
					<td>
						Organisation et réalisation des formations (analyse du besoin, convocation,
						positionnement, émargement)
					</td>
					<td>Identité, fonction, employeur, coordonnées professionnelles, niveau, présence</td>
					<td>Exécution du contrat</td>
					<td>5 ans après la fin de l’action</td>
				</tr>
				<tr>
					<td>
						Évaluation des acquis, attestations, certificat de réalisation, dossiers des financeurs
						(OPCO)
					</td>
					<td>Identité, résultats d’évaluation, durée suivie</td>
					<td>Exécution du contrat, obligation légale</td>
					<td>5 ans après la fin de l’action</td>
				</tr>
				<tr>
					<td>Satisfaction et amélioration continue, certification Qualiopi</td>
					<td>Identité (si nominatif), réponses aux évaluations à chaud et à froid</td>
					<td>Intérêt légitime</td>
					<td>3 ans</td>
				</tr>
				<tr>
					<td>Adaptation de la formation à une situation de handicap</td>
					<td
						>Besoins d’aménagement, informations de santé que vous choisissez de nous communiquer</td
					>
					<td>Consentement exprès</td>
					<td>1 an après la fin de l’action</td>
				</tr>
				<tr>
					<td>Facturation et comptabilité</td>
					<td>Identité, coordonnées, factures</td>
					<td>Obligation légale</td>
					<td>10 ans</td>
				</tr>
			</tbody>
		</table>
	</div>
	<p>
		Les données de formation sont le plus souvent transmises par votre employeur. Nous ne prenons
		aucune décision automatisée à votre sujet.
	</p>

	<h2>3. Qui y a accès ?</h2>
	<p>
		Seules les personnes habilitées de LCID et nos formateurs ont accès à vos données, dans la
		limite de leurs missions. Elles peuvent aussi être communiquées :
	</p>
	<ul>
		<li>à votre employeur, qui a commandé la formation ;</li>
		<li>aux financeurs (OPCO, autres organismes) pour le suivi et le paiement ;</li>
		<li>à l’organisme certificateur Qualiopi lors des audits ;</li>
		<li>
			à l’administration, lorsque la loi l’exige (bilan pédagogique et financier, contrôles) ;
		</li>
		<li>
			à nos prestataires techniques (hébergement du site, messagerie, stockage, comptable...), liés
			par un contrat de sous-traitance.
		</li>
	</ul>
	<p>Vos données ne sont ni vendues ni cédées à des fins commerciales.</p>

	<h2>4. Comment protégeons-nous vos données ?</h2>
	<p>
		Nous limitons les accès aux personnes habilitées, utilisons des mots de passe robustes,
		sauvegardons régulièrement nos fichiers, chiffrons les échanges de données sensibles et
		protégeons les documents papier emportés sur site.
	</p>

	<h2>5. Vos droits</h2>
	<p>
		Vous pouvez à tout moment demander l’accès à vos données, leur rectification, leur effacement,
		la limitation du traitement ou vous opposer à un traitement fondé sur notre intérêt légitime.
		Lorsque le traitement repose sur votre consentement (données de handicap), vous pouvez le
		retirer à tout moment, sans effet sur ce qui a été fait avant.
	</p>
	<p>
		Pour exercer vos droits, écrivez à
		<a href="mailto:rgpd@lci-developpements.fr">rgpd@lci-developpements.fr</a>, en précisant votre
		demande. Nous pouvons vous demander un justificatif d’identité en cas de doute. Nous répondons
		dans un délai d’un mois.
	</p>
	<p>
		Si vous estimez que vos droits ne sont pas respectés, vous pouvez saisir la CNIL :
		<a href="https://www.cnil.fr" target="_blank" rel="external noopener noreferrer">www.cnil.fr</a
		>, 3 place de Fontenoy, TSA 80715, 75334 Paris Cedex 07.
	</p>

	<h2>6. Site web et cookies</h2>
	<p>
		Ce site n’utilise aucun cookie nécessitant votre consentement ; seuls des cookies techniques,
		indispensables à son fonctionnement, peuvent être déposés.
	</p>

	<h2>7. Modifications</h2>
	<p>
		Nous pouvons modifier cette politique pour tenir compte de l’évolution de nos pratiques ou de la
		réglementation. La date de dernière mise à jour figure en haut de cette page.
	</p>

	<p>
		Voir aussi les <a href={resolve('/mentions-legales/')}>mentions légales</a> du site.
	</p>
</LegalPage>

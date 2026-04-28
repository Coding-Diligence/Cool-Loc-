import viewFooter from './layout/footer';

export default () => (`
  <section class="section">
    <div class="block">
      <h1 class="title is-2">Conditions d'Utilisation</h1>
      <p>Bienvenue sur le site <strong>Coloc+</strong> (accessible via <a class="is-underlined" href="https://colocplus.com">https://colocplus.com</a>). En utilisant notre site web, vous acceptez de vous conformer aux présentes conditions d'utilisation. Veuillez les lire attentivement.</p>
    </div>
    
    <div class="block">
      <h2 class="title is-4">1. Acceptation des conditions</h2>
      <p>En accédant et en utilisant le site Coloc+, vous reconnaissez avoir lu, compris et accepté sans réserve les présentes conditions d'utilisation. Si vous ne les acceptez pas, nous vous prions de ne pas utiliser notre site.</p>
    </div>

    <div class="block">
      <h2 class="title is-4">2. Services proposés</h2>
      <p>Coloc+ est une plateforme permettant aux colocataires de gérer les tâches, les dépenses communes, de suivre un calendrier partagé et de communiquer au sein de la colocation via un système d'annonces. Tous les services sont fournis tels quels, sans garantie de disponibilité ou de performance continue.</p>
    </div>
    
    <div class="block">
      <h2 class="title is-4">3. Inscription et utilisation du site</h2>
      <p>Pour utiliser certaines fonctionnalités du site, vous devrez créer un compte personnel. Vous êtes responsable de la confidentialité de vos informations de connexion et de toutes les activités réalisées via votre compte.</p>
    </div>

    <div class="block content">
      <h2 class="title is-4">4. Responsabilités de l'utilisateur</h2>
      <p>En utilisant Coloc+, vous vous engagez à ne pas :</p>
      <ul class="is-lower-alpha">
          <li>Utiliser le site à des fins illégales ou contraires à la loi en vigueur.</li>
          <li>Transmettre des contenus offensants, diffamatoires ou nuisibles.</li>
          <li>Tenter d'accéder illégalement aux données d'autres utilisateurs ou de compromettre la sécurité du site.</li>
      </ul>
    </div>

    <div class="block">
      <h2 class="title is-4">5. Propriété intellectuelle</h2>
      <p>Tous les contenus présents sur le site (textes, images, logos, etc.) sont protégés par le droit d'auteur et appartiennent à Coloc+. Toute reproduction, modification ou distribution sans autorisation préalable est interdite.</p>
    </div>

    <div class="block">
      <h2 class="title is-4">6. Limitation de responsabilité</h2>
      <p>Coloc+ ne peut être tenu responsable des dommages directs ou indirects résultant de l'utilisation ou de l'impossibilité d'utiliser les services proposés sur le site.</p>
    </div>

    <div class="block">
      <h2 class="title is-4">7. Modification des conditions d'utilisation</h2>
      <p>Coloc+ se réserve le droit de modifier à tout moment les présentes conditions d'utilisation. Toute modification prendra effet dès sa publication sur cette page. Il est de la responsabilité de l'utilisateur de consulter régulièrement cette page pour prendre connaissance des éventuelles mises à jour.</p>
    </div>

    <div class="block">
      <h2 class="title is-4">8. Contact</h2>
      <p>Pour toute question relative à ces conditions d'utilisation, veuillez nous contacter à l'adresse suivante : <a href="mailto:contact@colocplus.com">contact@colocplus.com</a>.</p>
    </div>

    <p>Date de dernière mise à jour : 11 septembre 2024</p>
  </section>

  ${viewFooter()}

`);

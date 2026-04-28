export default (hasSession) => (`
  
  <div class="level">
    <div class="level-item has-text-centered">
      <div>
        <h1 class="title is-3 my-4">404 — Page non trouvée</h1>
        <p class="my-3">La page que vous cherchez n'existe pas.</p>
        
        ${!hasSession ? `
          <a class="button is-primary" href="/home">Retourner à l'accueil</a>
        ` : `
          <a class="button is-primary" href="/dashboard">Retourner à votre tableau de bord</a>
        `}
      </div>
    </div>
  </div>
`);

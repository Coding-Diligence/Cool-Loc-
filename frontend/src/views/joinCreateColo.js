export default () => (`
  <h1 class="title is-2 has-text-centered">Bienvenue sur CoolLoc</h1> 

  <div class="container block is-max-desktop">
    <form action="" method="post" id="create-colo-form" class="box">
      <h1 class="title is-4 has-text-centered">Créer une colocation</h1>
      <div class="field">
        <label class="label">Nom</label>
        <div class="control has-icons-left has-icons-right">
          <input class="input" type="text" id="name-input" placeholder="Le nom de votre colocation" name="colo-name">
          <span class="icon is-small is-left">
            <i class="fa-solid fa-house-chimney-user"></i>
          </span>
          <span class="icon is-small is-right is-hidden" id="email-warning">
            <i class="fas fa-exclamation-triangle"></i>
          </span>
        </div>
        <p class="help is-danger is-hidden" id="email-warning-label">Nom invalide</p>
      </div>

      <div class="field is-grouped">
        <div class="control">
          <button class="button is-primary" type="submit" id="create-colo-button">Créer ma colocation</button>
        </div>
      </div>
    </form>
    
    <hr class="is-divider">
    
    <div class="box">
      <h1 class="title is-4 has-text-centered">Rejoindre une colocation</h1>
      <p class="is-6 has-text-centered" id="join-colo-label">Pour rejoindre une colocation le créateur doit vous y inviter dans la page "Membres".</p>
    </div>
  </div>
`);

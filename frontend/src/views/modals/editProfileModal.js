export default () => (`
  <div class="container" id="app">
    <div id="image-modal" class="modal">
      <div class="modal-background"></div>
      <div class="modal-content">
       <div class="modal-card">
      <header class="modal-card-head">
        <p class="modal-card-title">Modifier votre profil</p>
      </header>
      <section class="modal-card-body">
        
        <div class="container block is-max-desktop">
    <form action="" method="post" id="edit-profile-form" class="box">
    
    <div class="field is-horizontal">
      <div class="field-body">
        <div class="field">
        <label class="label">Prénom</label>
          <p class="control is-expanded has-icons-left">
            <input class="input" type="text" placeholder="Prénom" id="first-name-input">
            <span class="icon is-small is-left">
              <i class="fas fa-user"></i>
            </span>
          </p>
        </div>
        <div class="field">
        <label class="label">Nom</label>
          <p class="control is-expanded has-icons-left has-icons-right">
            <input class="input" type="text" placeholder="Nom" id="last-name-input">
            <span class="icon is-small is-left">
              <i class="fas fa-user-tag"></i>
            </span>
          </p>
        </div>
      </div>
    </div>

      <div class="field">
        <label class="label">Adresse email</label>
        <div class="control has-icons-left has-icons-right">
          <input class="input" type="email" id="email-input" placeholder="Votre adresse email" name="email">
          <span class="icon is-small is-left">
            <i class="fas fa-envelope"></i>
          </span>
          <span class="icon is-small is-right is-hidden" id="email-warning">
            <i class="fas fa-exclamation-triangle"></i>
          </span>
        </div>
        <p class="help is-danger is-hidden" id="email-warning-label">Email invalide</p>
      </div>
      
      <hr>

      <div class="field">
        <label class="label">Ancien mot de passe</label>
        <div class="control has-icons-left has-icons-right">
          <input class="input" type="password" id="old-password-input" placeholder="Mot de passe" name="password">
          <span class="icon is-small is-left">
            <i class="fa-solid fa-unlock"></i>
          </span>
        </div>
        <p class="help is-danger is-hidden" id="incorrect-password-warning-label">Mot de passe incorrect</p>
        <p class="help is-danger is-hidden" id="no-old-password-warning-label">Vous devez indiquer votre ancien mot de passe</p>
      </div>
      
      <div class="field">
        <label class="label">Nouveau mot de passe</label>
        <div class="control has-icons-left">
          <input class="input" type="password" id="new-password-input" placeholder="Mot de passe" name="password">
          <span class="icon is-small is-left">
            <i class="fas fa-lock"></i>
          </span>
          <span class="icon is-small is-right is-hidden" id="password-warning">
            <i class="fas fa-exclamation-triangle"></i>
          </span>
        </div>
        <p class="help is-danger is-hidden" id="password-warning-label">Mot de passe invalide</p>
      </div>
      </form>
    </div>
        
      </section>
      <footer class="modal-card-foot buttons">
        <button class="button" id="modal-cancel">Annuler</button>
        <button class="button is-primary edit-profile-button" id="modal-save">Enregistrer les changements</button>
      </footer>
    </div>
      </div>
      <button id="modal-close" class="modal-close"></button>
    </div>
  </div>
`);

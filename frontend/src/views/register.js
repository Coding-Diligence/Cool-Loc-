export default () => (`
  <h1 class="title is-3">Créez votre compte</h1>
      
  <div class="container block is-max-desktop">
    <form action="" method="post" id="register-form" class="box">
    
    <div class="field is-horizontal">
      <div class="field-body">
        <div class="field">
        <label class="label">Prénom</label>
          <p class="control is-expanded has-icons-left">
            <input class="input" type="text" placeholder="Prénom" id="first-name-input" minlength="2" maxlength="20">
            <span class="icon is-small is-left">
              <i class="fas fa-user"></i>
            </span>
          </p>
        </div>
        <div class="field">
        <label class="label">Nom</label>
          <p class="control is-expanded has-icons-left has-icons-right">
            <input class="input" type="text" placeholder="Nom" id="last-name-input" minlength="2" maxlength="50">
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
          <input class="input" type="email" id="email-input" placeholder="Votre adresse email" name="email" minlength="5" maxlength="100">
          <span class="icon is-small is-left">
            <i class="fas fa-envelope"></i>
          </span>
          <span class="icon is-small is-right is-hidden" id="email-warning">
            <i class="fas fa-exclamation-triangle"></i>
          </span>
        </div>
        <p class="help is-danger is-hidden" id="email-warning-label">Email invalide</p>
      </div>

      <div class="field">
        <label class="label">Mot de passe</label>
        <div class="control has-icons-left has-icons-right">
          <input class="input" type="password" id="password-input" placeholder="Mot de passe" name="password" minlength="3">
          <span class="icon is-small is-left">
            <i class="fas fa-lock"></i>
          </span>
          <span class="icon is-small is-right is-hidden" id="password-warning">
            <i class="fas fa-exclamation-triangle"></i>
          </span>
        </div>
        <p class="help is-link">Le mot de passe doit contenir au moins 8 caractères, et au moins : une majuscule, une minuscule, un chiffre et un caractère spécial</p>
        <p class="help is-danger is-hidden" id="password-warning-label">Mot de passe non valide</p>
      </div>

      <div class="field is-grouped">
        <div class="control">
          <button class="button is-primary register-button" type="submit" disabled>S'inscrire</button>
        </div>
      </div>
    </form>
    <p>Vous avez déjà un compte ? <a href="/login">Se connecter</a></p>
  </div>
`);

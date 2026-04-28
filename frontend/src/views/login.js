export default () => (`
  <h1 class="title is-3">Connexion</h1>
  
  <div class="container block is-max-desktop">
    <form action="" method="post" id="login-form" class="box">
        <div class="field">
          <p class="control has-icons-left has-icons-right">
            <input class="input" type="email" placeholder="Adresse email" name="email" id="email-input">
            <span class="icon is-small is-left">
              <i class="fas fa-envelope"></i>
            </span>
            <span class="icon is-small is-right is-hidden" id="email-warning">
              <i class="fas fa-exclamation-triangle"></i>
            </span>
            </p>
          </div>
          <p class="help is-danger is-hidden" id="email-warning-label">Email invalide</p>
        
        <div class="field">
          <p class="control has-icons-left has-icons-right">
            <input class="input" type="password" placeholder="Mot de passe" name="password" id="password-input">
            <span class="icon is-small is-left">
              <i class="fas fa-lock"></i>
            </span>
            <span class="icon is-small is-right is-hidden" id="password-warning">
            <i class="fas fa-exclamation-triangle"></i>
          </span>
          </p>
        </div>
        <p class="help is-danger is-hidden" id="password-warning-label">Mot de passe non valide</p>
        
        <div class="field">
          <p class="control">
            <button class="button is-primary login-button" type="submit" disabled>
                Se connecter
            </button>
          </p>
          <p class="help is-danger is-hidden" id="email-password-incorrect-text">
            Adresse email ou mot de passe incorrect
          </p>
        </div>
    </form>
    <p>Pas encore de compte ? <a href="/register">S'inscrire</a></p>
  </div>
`);

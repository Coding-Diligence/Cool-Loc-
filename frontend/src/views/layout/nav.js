export default (userData) => `
<div class="row">
  <div class="col-12">
    <nav class="navbar" role="navigation" aria-label="main navigation">
      <div class="navbar-brand">
        <a class="navbar-item" href="/">
          <strong>CoolLoc</strong>
        </a>
    
        <a role="button" class="navbar-burger" aria-label="menu" aria-expanded="false" data-target="navbarBasicExample">
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
        </a>
      </div>
    
      <div id="navbarBasicExample" class="navbar-menu">
        <div class="navbar-start">
          ${userData !== {} && userData !== undefined && userData.colo_id ? `
            <a class="navbar-item" href="/dashboard">
              Tableau de bord
            </a>
          
            <a class="navbar-item" href="/calendar">
              Calendrier
            </a>
      
            <a class="navbar-item" href="/expenses">
              Dépenses
            </a>
            
            <a class="navbar-item" href="/tasks">
              Tâches
            </a>
            
            <a class="navbar-item" href="/members">
              Membres
            </a>
            ` : (userData !== {} && userData !== undefined && !userData.colo_id ? `
            <a class="navbar-item" href="/join-create-colo">
              Rejoindre ou créer une colocation
            </a>
            ` : '')}
        </div>
    
        <div class="navbar-end">
          <div class="navbar-item">
            <div class="buttons">
              ${userData !== {} && userData !== undefined && userData.colo_id ? `
                <div class="dropdown is-hoverable notification-dropdown" id="dropdown">
                  <div class="dropdown-trigger">
                    <button class="button is-link is-light" aria-haspopup="true" aria-controls="dropdown-menu" name="Messages non lus">
                      <span class="icon is-small">
                        <i class="fa-solid fa-bell fa-bounce notificationBell" aria-hidden="true"></i>
                      </span>
                    </button>
                  </div>
                  <div class="dropdown-menu" id="dropdown-menu" role="menu">
                    <div class="dropdown-content notifications"></div>
                  </div>
                </div>
                
                <a class="button" href="/profile">
                  <span class="icon">
                    <i class="fa-solid fa-circle-user"></i>
                  </span>
                  <span>
                    <strong>Compte & colocation</strong>
                  </span>
                </a>
                <a class="button is-light" href="/logout">
                  Déconnexion
                </a>
                ` : (userData !== {} && userData !== undefined && !userData.colo_id ? `
                <a class="button is-light" href="/logout">
                  Déconnexion
                </a>
              ` : `
                <a class="button is-primary" href="/register">
                    <strong>S'inscrire</strong>
                  </a>
                  <a class="button is-light" href="/login">
                    Se connecter
                  </a>
              `)}
            </div>
          </div>
        </div>
      </div>
    </nav>
  </div>
</div>
  `;

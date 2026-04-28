export default () => (`
<div class="container" id="app">
  <div id="image-invite-modal" class="modal">
    <div class="modal-background"></div>
    <div class="modal-content">
     <div class="modal-card">
      <header class="modal-card-head">
        <p class="modal-card-title">Inviter un colocataire</p>
      </header>
      <section class="modal-card-body">
        <div class="container block is-max-desktop">
          <form action="" id="invite-form">

            <div class="field">
              <label class="label">Email de la personne à inviter</label>
              <p class="control is-expanded has-icons-left">
                <input class="input" type="text" placeholder="Email" id="invite-email-input">
                <span class="icon is-small is-left">
                  <i class="fa-solid fa-envelope"></i>
                </span>
              </p>
            </div>
            
          </form>
        </div>
      </section>
      <footer class="modal-card-foot buttons">
        <button class="button" id="invite-modal-cancel">Annuler</button>
        <button class="button is-primary" id="invite-modal-save">Inviter</button>
      </footer>
    </div>
  </div>
  <button id="invite-modal-close" class="modal-close"></button>
  </div>
</div>
`);

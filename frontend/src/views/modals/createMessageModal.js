export default () => (`
<div class="container" id="app">
  <div id="image-message-modal" class="modal">
    <div class="modal-background"></div>
    <div class="modal-content">
     <div class="modal-card">
      <header class="modal-card-head">
        <p class="modal-card-title">Envoyer un message aux colocataires</p>
      </header>
      <section class="modal-card-body">
        <div class="container block is-max-desktop">
          <form action="" method="post" id="message-form">

            <div class="field">
              <label class="label">Message</label>
              <p class="control is-expanded has-icons-left">
                <input class="input" type="text" placeholder="Ex: Le plombier passera jeudi matin" id="message-content-input">
                <span class="icon is-small is-left">
                  <i class="fa-solid fa-comments"></i>
                </span>
              </p>
            </div>
            
          </form>
        </div>
      </section>
      <footer class="modal-card-foot buttons">
        <button class="button" id="message-modal-cancel">Annuler</button>
        <button class="button is-primary" id="message-modal-save">Envoyer à tout le monde</button>
      </footer>
    </div>
  </div>
  <button id="message-modal-close" class="modal-close"></button>
  </div>
</div>
`);

export default () => (`
<div class="container" id="app">
  <div id="image-modal" class="modal is-active">
    <div class="modal-background"></div>
      <div class="modal-content">
        <div class="modal-card">
          <header class="modal-card-head">
            <p class="modal-card-title">Modifier une tâche</p>
          </header>

          <section class="modal-card-body">
            <div class="container block is-max-desktop">
              <form action="" method="post" id="edit-task-form">
                <div class="field">
                  <label class="label">Nom de la tâche</label>
                  <div class="control has-icons-left has-icons-right">
                    <input class="input" type="text" id="name-input" placeholder="Ex: Sortir les poubelles" name="name" maxlength="100">
                    <span class="icon is-small is-left">
                      <i class="fas fa-tag"></i>
                    </span>
                  </div>
                </div>
                
                <div class="field">
                  <label class="label">Description de la tâche</label>
                  <div class="control has-icons-left has-icons-right">
                    <input class="input" type="text" id="description-input" placeholder="Ex: Devant la résidence" name="description" maxlength="250">
                    <span class="icon is-small is-left">
                      <i class="fa-solid fa-align-left"></i>
                    </span>
                  </div>
                </div>

                <div class="level">
                  <div class="level-left">
                    <div class="side-form">
                      <div class="field">
                        <label class="label">Priorité</label>
                        <div class="control is-expanded has-icons-left has-icons-right">
                          <div class="select">
                            <select id="priority-select">
                              <option value="1">Urgent</option>
                              <option value="2">Prioritaire</option>
                              <option value="3">Non prioritaire</option>
                            </select>
                          </div>
                          <span class="icon is-small is-left">
                            <i class="fa-solid fa-list-check"></i>
                          </span>
                        </div>
                      </div>
                      
                      <div class="field" id="categories">
                        <label class="label">Catégorie</label>
                        <div class="control is-expanded has-icons-left has-icons-right">
                          <div class="select">
                            <select id="categories-select"></select>
                          </div>
                          <span class="icon is-small is-left">
                            <i class="fa-solid fa-list"></i>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                    
                  </div>
                </div>

                <div class="date-picker"></div>
              </form>
            </div>
          </section>
          
          <footer class="modal-card-foot buttons">
            <a class="button" href="/dashboard">Annuler</a>
            <a class="button is-primary save-changes">Modifier cette tâche</a>
          </footer>
        </div>
      </div>
    <button id="modal-close" class="modal-close"></button>
  </div>
</div>
`);

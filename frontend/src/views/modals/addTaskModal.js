export default () => (`
<div class="container" id="app">
  <div id="image-modal" class="modal">
    <div class="modal-background"></div>
      <div class="modal-content">
        <div class="modal-card">
          <header class="modal-card-head">
            <p class="modal-card-title">Ajouter une tâche</p>
          </header>

          <section class="modal-card-body">
            <div class="container block is-max-desktop">
              <form action="" method="post" id="add-task-form">
                <div class="level">
                  <div class="level-left">
                    <div class="field">
                      <label class="label">Nom de la tâche</label>
                      <div class="control has-icons-left has-icons-right">
                        <input class="input" type="text" id="name-input" placeholder="Ex: Sortir les poubelles" name="name" maxlength="100">
                        <span class="icon is-small is-left">
                          <i class="fas fa-tag"></i>
                        </span>
                      </div>
                    </div>
                  </div>
                  <div class="level-right">
                    <div class="field">
                      <label class="label">Description de la tâche</label>
                      <div class="control has-icons-left has-icons-right">
                        <input class="input" type="text" id="description-input" placeholder="Ex: Devant la résidence" name="description" maxlength="250">
                        <span class="icon is-small is-left">
                          <i class="fa-solid fa-align-left"></i>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div class="level is-mobile">
                  <div class="level-left">
                    <div class="side-form">
                      <div class="field">
                        <label class="label">Priorité</label>
                        <div class="control is-expanded has-icons-left has-icons-right">
                          <div class="select">
                            <select id="scope-select">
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

                   <div class="level-left">
                    <div class="field" id="participants">
                      <label class="label">Membres assignés</label>
                      <div class="control is-expanded">
                          <div class="select is-multiple modal-select-users">
                            <select id="users-select" multiple></select>
                          </div>
                      </div>
                      <span class="help">Sélectionnez les personnes à assigner à cette tâche</span>
                    </div>
                  </div>
                </div>

                <div class="date-picker"></div>
              </form>
            </div>
          </section>
          
          <footer class="modal-card-foot">
            <div class="buttons">
              <button class="button" id="modal-cancel">Annuler</button>
              <button class="button is-primary" id="modal-save">Ajouter</button>
            </div>
          </footer>
        </div>
      </div>
    <button id="modal-close" class="modal-close"></button>
  </div>
</div>
`);

export default () => (`
  <h1 class="title is-3">Ajouter un frais de groupe</h1>
  
  <div class="container block is-max-desktop">
    <form action="" method="post" id="add-expense-form" class="box">
    
    <div class="field is-horizontal">
      <div class="field-body">
        <div class="field">
        <label class="label">Nom de la dépense</label>
          <p class="control is-expanded has-icons-left">
            <input class="input" type="text" placeholder="Ex: Loyer, Travaux" id="title-input" maxlength="80">
            <span class="icon is-small is-left">
              <i class="fa-solid fa-building-circle-check"></i>
            </span>
          </p>
        </div>
        <div class="field">
        <label class="label">Montant</label>
          <p class="control is-expanded has-icons-left has-icons-right">
            <input class="input" type="number" placeholder="Ex: 450" id="amount-input">
            <span class="icon is-small is-left">
              <i class="fas fa-euro-sign"></i>
            </span>
          </p>
        </div>
      </div>
    </div>
    
    <div class="field is-horizontal">
      <div class="field-body">
        <div class="field">
          <label class="label">Qui doit participer ?</label>
          <div class="control is-expanded has-icons-left has-icons-right">
            <div class="select">
              <select id="scope-select">
                <option value="all">Tout le monde</option>
                <option value="someone">Seulement certaines personnes</option>
              </select>
            </div>
            <span class="icon is-small is-left">
              <i class="fa-solid fa-piggy-bank"></i>
            </span>
          </div>
        </div>
        
        <div class="field is-hidden" id="participants">
          <label class="label">Participants</label>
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
      
      <div class="field is-grouped">
        <div class="control">
          <button class="button is-primary" type="submit" id="register-button">Créer</button>
        </div>
      </div>
    </form>
  </div>
 
`);

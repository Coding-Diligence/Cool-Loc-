import addTaskModal from './modals/addTaskModal';
import createMessageModal from './modals/createMessageModal';

export default () => `
  <div class="level">
    <div class="level-left">
      <h1 class="title is-2">Tableau de bord</h1>
    </div>
    <div class="level-right">
      <div class="dropdown is-right is-hoverable" id="dropdown">
        <div class="dropdown-trigger">
          <button class="button is-primary" aria-haspopup="true" aria-controls="dropdown-menu">
            <span class="icon is-small">
              <i class="fa-solid fa-plus" aria-hidden="true"></i>
            </span>
            <span>Ajouter</span>
          </button>
        </div>
        <div class="dropdown-menu" id="dropdown-menu" role="menu">
          <div class="dropdown-content">
            <a class="dropdown-item" id="showAddTaskModal"><strong>Tâche</strong></a>
            <a class="dropdown-item" href="/add-expense"><strong>Dépense de groupe</strong></a>
            <hr class="dropdown-divider" />
            <a class="dropdown-item" id="showCreateMessageModal">Faire une communication</a>
          </div>
        </div>
      </div>
    </div>
  </div>
  
  <section>
    <h2 class="title is-4"><a href="/expenses">Dépenses de groupe</a></h2>
  
    <div class="scrollMenu" id="expenses-section">
      <div class="column is-2 addExpenseToPayCard drop-zone add-group-expense is-hidden" onclick="window.location.href = '/add-expense'">
          <div class="add-group-expense-label">
            <i class="fa-solid fa-plus fa-2xl"></i>
        </div>
      </div>
      
      <div class="no-expense is-flex is-flex-direction-column is-align-items-center is-justify-content-center">
          <p class="">Les dépenses de groupe apparaitront ici</p>
          <a class="button is-primary" href="/add-expense">
            <span class="icon is-small">
              <i class="fa-solid fa-hand-holding-dollar"></i>
            </span>
            <span>Créer une dépense de groupe</span>
          </a>
      </div>
    </div>
  </section>
  
  <section>
    <div class="columns mt-4">
    <div class="column is-two-thirds">
      <h2 class="title is-4"><a href="/tasks">Vos tâches</a></h2>
      <div class="container">
        <h2 class="title is-5"><strong>À faire</strong></h2>
        <div id="notFinishedTasks" data-id="1"></div>
      </div>
    </div>
    <div class="column">
      <h2 class="title is-4"><a href="/calendar">Aujourd'hui</a></h2>
      <div class="calendar"></div>
    </div>
  </div>
  </section>
 
 ${addTaskModal()}
 ${createMessageModal()}
`;

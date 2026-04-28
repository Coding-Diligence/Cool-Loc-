import addTaskModal from './modals/addTaskModal';

export default () => (`
  <div class="level">
    <div class="level-left">
      <h1 class="title is-2">Gestion des tâches</h1>
    </div>
    <div class="level-right">
      <a class="button is-primary" id="showAddTaskModal">Créer une tâche</a>
    </div>
  </div>
  
  <nav class="level is-mobile">
    <div class="level-item has-text-centered">
      <div>
        <p class="heading">Tâches à faire</p>
        <p class="title" id="todo">0</p>
      </div>
    </div>
    <div class="level-item has-text-centered">
      <div>
        <p class="heading">Tâches réalisées</p>
        <p class="title" id="total">0</p>
      </div>
    </div>
  </nav>
    
  <div class="container">
   <div class="columns">
     <div class="column">
       <div>
         <h2 class="title is-5"><strong>À faire</strong></h2>
         <div id="notFinishedTasks" class="list-group drop-zone" data-id="1"></div>
       </div>
    </div>
     <div class="column">
       <div>
         <h2 class="title is-5"><strong>Terminées</strong></h2>
         <div id="finishedTasks" class="list-group drop-zone" data-id="1">
         </div>
       </div>
      </div>
   </div>
 </div>
 ${addTaskModal()}
`);

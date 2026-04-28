import inviteMemberModal from './modals/inviteMemberModal';
import editProfileModal from './modals/editProfileModal';
import formatDateHuman from '../../utils/functions/formatDateHuman';

export default (data) => (`
  <h1 class="title is-3">Compte & colocation</h1>
  
  <div class="columns profile">
    <div class="column is-three-fifths">
        <div class="box">
          <div class="content">
            <div class="level is-mobile">
              <div class="level-left is-flex-direction-row">
               <i class="fa-solid fa-circle-user"></i>
               <p class="title is-4">Vos informations</p>
              </div>
            </div>
            
            <p class="is-size-5 has-text-weight-medium">${data.first_name} ${data.last_name}</p>
            <p class="is-size-6 has-text-weight-medium">${data.email}</p>
            <p class="is-size-6 has-text-weight-medium">Compte créé le ${formatDateHuman(data.created_at)}</p>
            
            <div class="buttons">
              <a class="button is-primary" id="showModal">
                <span class="icon is-small">
                 <i class="fa-solid fa-pen"></i>
                </span>
                <span>Modifier mon compte</span>
              </a>
              <a class="button is-danger is-outlined" id="deleteAccountButton">
                <span class="icon is-small">
                 <i class="fa-solid fa-trash-can"></i>
                </span>
                <span>Supprimer mon compte</span>
              </a>
            </div>
        </div>
      </div>
    
    
    <div class="box">
      <div class="level is-mobile">
        <div class="level-left is-flex-direction-row">
          <i class="fa-solid fa-house"></i>
          <p class="title is-4">Votre colocation</p>
        </div>
        <div class="level-right">
          <a id="showInviteModal"><i class="fa-solid fa-user-plus fa-lg icon-black"></i></a>
        </div>
      </div>
      ${data.colo_id ? `
        <p class="is-size-5 has-text-weight-medium">${data.name}</p>
        <div class="buttons">
          <a class="button is-light" id="leaveColocationButton">
            <span class="icon is-small">
             <i class="fa-solid fa-right-from-bracket"></i>
            </span>
            <span>Quitter ma colocation</span>
          </a>
          ${data.user_id === data.colo_admin_id ? `
            <a class="button is-danger is-outlined" id="deleteColoButton">
              <span class="icon is-small">
               <i class="fa-solid fa-trash-can"></i>
              </span>
              <span>Supprimer ma colocation</span>
            </a>
          ` : ''}
        </div>
      ` : `
        <p class="title is-6">Vous n'êtes dans aucune colocation</p>
      `}
    </div>
  </div>
    
    <div class="column">
       <p class="title is-4">Communications</p>
      <div class="notifications-section"></div>
    </div>
  </div>
  
  ${inviteMemberModal()}
  ${editProfileModal()}
  `);

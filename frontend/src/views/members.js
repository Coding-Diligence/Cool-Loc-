import inviteMemberModal from './modals/inviteMemberModal';

export default () => (`
  <div class="level">
      <div class="level-left">
          <h1 class="title is-2">Membres</h1>
      </div>
      <div class="level-right">
          <a class="button is-primary" id="showInviteModal">
            <span class="icon is-small">
              <i class="fa-solid fa-user-plus"></i>
            </span>
            <span>Inviter quelqu'un</span>
          </a>
          
          ${inviteMemberModal()}
      </div>
  </div>
  
  <table class="table is-bordered is-hoverable is-fullwidth">
  <thead>
    <tr>
      <th>ID</th>
      <th>Prénom & nom</th>
      <th>Tâches assignés (en cours)</th>
      <th>Arrivé le</th>
    </tr>
  </thead>
  <tbody id="members-table"></tbody>
</table>
`);

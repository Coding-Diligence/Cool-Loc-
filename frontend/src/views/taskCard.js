import getRelativeTime from '../../utils/functions/getRelativeTime';

export default (data) => {
  const priority = {
    title: data.priority === 1 ? 'Urgent' : data.priority === 2 ? 'Prioritaire' : 'Non prioritaire',
    color: data.priority === 1 ? 'is-danger is-light' : data.priority === 2 ? 'is-warning is-light' : 'is-light'
  };

  const textColor = new Date(data.end_date) - new Date() < 0 ? 'red' : 'black';

  const dateOfTask = new Date(data.start_date).getDate() === new Date(data.end_date).getDate() ? `<p style="color: ${textColor}">À faire ${getRelativeTime(new Date(data.start_date))}</p>` : `<p style="color: ${textColor}">Du ${new Date(data.start_date).toLocaleDateString()} au ${new Date(data.end_date).toLocaleDateString()}</p>`;

  return `
  <div class="list-group-item task-card" task-id="${data.task_id}">
     <div class="column">
      <div class="box task-card-inside">
        <div class="content">
          <div class="level is-mobile">
            <div class="level-left is-flex-direction-row">
              <i class="fa-regular fa-circle finish-task-icon fa-lg" task-id="${data.task_id}" onclick="new Audio('https://dl.sndup.net/d2dzq/pop.mp3').play();"></i>
              <p class="title is-4 task-title" task-id="${data.task_id}">${data.title}</p>
            </div>
            <div class="level-right is-flex-direction-row">
              <span class="tag ${priority.color}"><strong>${priority.title}</strong></span>
              <span class="tag is-primary">${data.category_name}</span>
            </div>
          </div>
          <p>${data.description}</p>
          <p>${dateOfTask}</p>
          <div class="level is-mobile">
            <div class="level-left is-flex-direction-row">
              ${data.members.map((member) => `
                <span class="user-tag tag is-info ${data.is_finished ? 'is-light' : 'is-danger is-light'}" id="${member.user_id}">@${member.first_name} ${member.last_name[0]}.</span>
              `).join('')}
            </div>
            <div class="level-right is-flex-direction-row">
              <i class="fa-solid fa-pen edit-task-button is-clickable" onclick="window.location.href = '/edit-task?id=${data.task_id}'" style="display: none;"></i>
              <i class="fa-solid fa-trash delete-task-button is-clickable" task-id="${data.task_id}" style="display: none;"></i>
            </div>
          </div>
        </div>
      </div>
    </div>
    <audio id="audio" src="https://dl.sndup.net/d2dzq/pop.mp3"></audio>
   </div>
`;
};

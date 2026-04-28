import axios from 'axios';
import toggleFinishedTask from './toggleFinishedTask';
import spreadConfettis from '../spreadConfettis';

function markTaskAsCompleted(userData, event, mode) {
  /* Mark a task as completed
    * @param {Object} userData
    * @param {Object} event
    * @param {String} mode 'click' or 'dragdrop'
    * @return {void}
   */
  event.preventDefault();

  const eventElement = mode === 'dragdrop' ? event.item : event.target;

  if (mode === 'click') {
    const taskCard = eventElement.closest('.task-card');
    taskCard.remove();

    if (document.querySelector('#notFinishedTasks').children.length === 1) {
      document.querySelector('.no-task').classList.remove('is-hidden');
      document.querySelector('.no-task').classList.add('is-flex');
    }
  }

  axios.put(`${process.env.API_URL}/task/user/${eventElement.getAttribute('task-id')}`, {
    task_id: eventElement.getAttribute('task-id'),
    user_id: userData.user_id
  });

  if (mode === 'dragdrop') {
    eventElement.querySelectorAll('.user-tag').forEach((tag) => {
      tag.classList.toggle('is-danger');
    });
    toggleFinishedTask(eventElement.getAttribute('task-id'));
  }

  spreadConfettis();
}

export default markTaskAsCompleted;

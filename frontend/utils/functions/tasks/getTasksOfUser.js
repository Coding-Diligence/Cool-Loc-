import axios from 'axios';
import viewTaskCard from '../../../src/views/taskCard';
import deleteTask from './deleteTask';
import toggleFinishedTask from './toggleFinishedTask';
import markTaskAsCompleted from './markAsCompleted';

async function getTasksOfUser(userData, mode) {
  /* Get all tasks of a user and display them
    *
    * @return {void}
   */
  const taskSection = document.querySelector('#notFinishedTasks');
  let taskFinishedSection;
  if (mode === 'dragdrop') {
    taskFinishedSection = document.querySelector('#finishedTasks');
  }
  let tasksData;
  await axios.get(`${process.env.API_URL}/task/user/${userData.user_id}`)
    .then((response) => {
      const todo = response.data.filter((task) => task.is_finished === 0).length;

      taskSection.innerHTML = `
        <div class="no-task is-flex-direction-column is-align-items-center is-justify-content-center ${response.data.length === 0 || todo === 0 ? 'is-flex' : 'is-hidden'}">
          <p class="">Vos tâches à réaliser apparaitront ici</p>
          <a class="button is-primary" onclick="document.querySelector('#showAddTaskModal').click()">
            <span class="icon is-small">
              <i class="fa-regular fa-circle-check"></i>
            </span>
            <span>Créer une tâche</span>
          </a>
        </div>
      `;

      response.data.forEach((task) => {
        if (task.is_finished === 0) {
          taskSection.innerHTML += viewTaskCard(task, userData);
        } else if (mode === 'dragdrop' && task.is_finished === 1) {
          taskFinishedSection.innerHTML += viewTaskCard(task);
          toggleFinishedTask(task.task_id);
        }
      });

      document.querySelectorAll('.delete-task-button').forEach((task) => {
        task.addEventListener('click', deleteTask.bind(this));
      });

      document.querySelectorAll('.finish-task-icon').forEach((task) => {
        task.addEventListener('click', (e) => {
          markTaskAsCompleted(userData, e, 'click');
        });
        const taskId = task.getAttribute('task-id');
        task.addEventListener('mouseenter', toggleFinishedTask.bind(this, taskId));
        task.addEventListener('mouseleave', toggleFinishedTask.bind(this, taskId));
      });

      tasksData = response.data;
    })
    .catch((error) => error);
  return tasksData;
}

export default getTasksOfUser;

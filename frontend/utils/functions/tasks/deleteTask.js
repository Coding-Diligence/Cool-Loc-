import axios from 'axios';

function deleteTask(e) {
  /* Delete a task
    * @param {Event} e
    *
    * @return {void}
   */
  e.preventDefault();
  const taskId = e.target.getAttribute('task-id');
  axios.delete(`${process.env.API_URL}/task/${taskId}`)
    .then((response) => {
      if (response.status === 200) {
        const taskCard = document.querySelector(`.task-card[task-id="${taskId}"]`);
        taskCard.remove();
      }
    })
    .catch((error) => error);
}

export default deleteTask;

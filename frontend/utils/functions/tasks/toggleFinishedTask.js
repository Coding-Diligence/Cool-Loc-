function toggleFinishedTask(taskId) {
  /* Toggle the check icon on a task
    *
    * @return {void}
   */
  const checkIcon = document.querySelector(`.finish-task-icon[task-id="${taskId}"`);
  checkIcon.classList.toggle('fa-circle');
  checkIcon.classList.toggle('fa-circle-check');
  const taskTitle = document.querySelector(`.task-title[task-id="${taskId}"`);
  taskTitle.classList.toggle('task-completed');
}

export default toggleFinishedTask;

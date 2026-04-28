import viewHome from '../views/tasks';
import initializeTaskModal from '../../utils/functions/tasks/initializeTaskModal';
import getTasksOfUser from '../../utils/functions/tasks/getTasksOfUser';
import initializeDragAndDrop from '../../utils/functions/tasks/initializeDragAndDrop';
import Controller from './Controller';

const Tasks = class extends Controller {
  constructor(userData) {
    super(userData);

    this.run();
  }

  render() {
    return `
      ${viewHome()}
    `;
  }

  getStats(tasks) {
    /* Get stats of tasks
      * @param {Array} tasks
      *
      * @return {void}
     */
    if (Object.keys(tasks).length === 0) {
      return;
    }

    const total = tasks.filter(
      (task) => task.is_finished !== 0
    );
    const todo = tasks.filter(
      (task) => task.is_finished === 0
    );

    document.querySelector('#total').textContent = `${total.length}`;
    document.querySelector('#todo').textContent = `${todo.length}`;
  }

  async run() {
    this.el.innerHTML += this.render();

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', async () => {
        await initializeTaskModal(this.userData);
      });
    } else {
      await initializeTaskModal(this.userData);
      const tasks = await getTasksOfUser(this.userData, 'dragdrop');
      this.getStats(tasks);
      initializeDragAndDrop(this.userData);
    }
  }
};

export default Tasks;

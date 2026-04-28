import Sortable from 'sortablejs';
import markTaskAsCompleted from './markAsCompleted';

function initializeDragAndDrop(userData) {
  /* Initialize the drag and drop feature
    * @param {Object} userData
    * @return {void}
   */
  // eslint-disable-next-line no-undef
  new Sortable(notFinishedTasks, { // notFinishedTasks is the ID of the element
    group: 'shared',
    animation: 150
  });

  // eslint-disable-next-line no-undef
  new Sortable(finishedTasks, { // finishedTasks is the ID of the element
    group: 'shared',
    animation: 150
  });

  document.querySelector('#finishedTasks').addEventListener('sort', (e) => {
    markTaskAsCompleted(userData, e, 'dragdrop');

    const fromEl = e.from;
    const toEl = e.to;
    if (fromEl.id === 'finishedTasks') {
      if (toEl.children.length === 2) {
        document.querySelector('.no-task').classList.add('is-hidden');
        document.querySelector('.no-task').classList.remove('is-flex');
      }
    } else if (fromEl.id === 'notFinishedTasks') {
      if (fromEl.children.length === 1) {
        document.querySelector('.no-task').classList.remove('is-hidden');
        document.querySelector('.no-task').classList.add('is-flex');
      }
    }
  });
}

export default initializeDragAndDrop;

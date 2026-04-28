import VanillaCalendar from 'vanilla-calendar-pro';
import addTask from './addTask';
import loadAllParticipants from '../loadAllParticipants';
import loadAllCategories from '../loadAllCategories';

let selectedDates = [];
let startTime = '00:00';

const datePickerOptions = {
  settings: {
    lang: 'fr',
    range: {
      disablePast: true
    },
    selection: {
      day: 'multiple-ranged',
      time: 24
    },
    selected: {
      dates: [`${new Date().toISOString().split('T')[0]}`]
    },
    visibility: {
      daysOutside: false,
      theme: 'light'
    }
  },
  actions: {
    clickDay: (event, self) => {
      if (self.selectedDates.length > 0) {
        selectedDates = self.selectedDates;
      }
    },
    changeTime: (event, self) => {
      startTime = self.selectedTime;
    },
    clear: () => {
      selectedDates = [];
    }
  }
};

async function initializeTaskModal(userData) {
  /* Initialize the task modal
    * @param {Object} userData
    * @return {void}
   */

  const btn = document.querySelector('#showAddTaskModal');
  const modalDlg = document.querySelector('#image-modal');
  const modalSaveBtn = document.querySelector('#modal-save');
  const modalCloseBtn = document.querySelector('#modal-close');
  const modalCancelBtn = document.querySelector('#modal-cancel');

  btn.addEventListener('click', () => {
    modalDlg.classList.add('is-active');
  });

  modalSaveBtn.addEventListener('click', (e) => {
    e.preventDefault();
    addTask(userData, selectedDates, startTime);
  });

  modalCloseBtn.addEventListener('click', () => {
    modalDlg.classList.remove('is-active');
  });

  modalCancelBtn.addEventListener('click', () => {
    modalDlg.classList.remove('is-active');
  });

  const calendar = new VanillaCalendar('.date-picker', datePickerOptions);
  calendar.init();

  loadAllParticipants(userData);
  loadAllCategories();
}

export default initializeTaskModal;

import axios from 'axios';
import VanillaCalendar from 'vanilla-calendar-pro';
import viewAddExpense from '../views/addExpense';
import loadAllParticipants from '../../utils/functions/loadAllParticipants';
import Controller from './Controller';

const AddExpense = class extends Controller {
  constructor(userData) {
    super(userData);

    this.selectedDates = [];

    this.run();
  }

  render() {
    return `
      ${viewAddExpense()}
    `;
  }

  toggleParticipants() {
    /* Handle select only few participants in expense
    * @return {void}
    */
    const select = document.querySelector('#scope-select');

    select.addEventListener('change', () => {
      const selected = select.options[select.selectedIndex].value;
      const participants = document.querySelector('#participants');

      if (selected === 'all') {
        participants.classList.add('is-hidden');
      } else {
        participants.classList.remove('is-hidden');
      }
    });
  }

  async createExpense(userData) {
    /* Create an expense
    * @param {Object} userData
    * @return {void}
     */
    const form = document.querySelector('#add-expense-form');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const amount = document.querySelector('#amount-input').value;
      const title = document.querySelector('#title-input').value;
      const distribution = document.querySelector('#scope-select').value;

      const selectedOptions = Array.from(document.querySelector('#users-select').selectedOptions);
      const participants = selectedOptions.map((option) => option.value);

      const limitDate = this.selectedDates[0];

      const apiUrl = `${process.env.API_URL}/expense`;

      axios.post(apiUrl, {
        amount: parseInt(amount, 10),
        title,
        distribution,
        limit_date: limitDate,
        user_id: userData.user_id,
        colo_id: userData.colo_id,
        participants
      }, {
        withCredentials: true
      }).then((response) => {
        if (response.status === 201) {
          axios.put(`${process.env.API_URL}/expenses/expense/${response.data.id}`, {
            user_id: this.userData.user_id,
            group_expense_id: response.data.id
          });
          window.location.href = '/dashboard';
        }
      })
        .catch(() => {
          window.location.href = '/add-expense';
        });
    });
  }

  run() {
    this.el.innerHTML += this.render();

    const datePickerOptions = {
      settings: {
        lang: 'fr',
        range: {
          disablePast: true
        },
        visibility: {
          daysOutside: false,
          theme: 'light'
        }
      },
      actions: {
        clickDay: (event, self) => {
          if (self.selectedDates.length > 0) {
            this.selectedDates = self.selectedDates;
          }
        }
      }
    };

    loadAllParticipants(this.userData);
    this.toggleParticipants();
    this.createExpense(this.userData);

    const calendar = new VanillaCalendar('.date-picker', datePickerOptions);
    calendar.init();
  }
};

export default AddExpense;

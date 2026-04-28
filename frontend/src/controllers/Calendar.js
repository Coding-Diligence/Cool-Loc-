import initCalendar from '../../utils/functions/calendar/initCalendar';
import viewCalendar from '../views/calendar';
import getAllTasks from '../../utils/functions/getAllTasks';
import Controller from './Controller';
import fetchExpenses from '../../utils/functions/expenses/fetchExpenses';

const CalendarController = class extends Controller {
  constructor(userData) {
    super(userData);

    this.run();
  }

  render() {
    return `
      ${viewCalendar()}
    `;
  }

  async initCalendar() {
    /* Initialize calendar
      * @return {void}
     */
    const expenses = await fetchExpenses(this.userData.user_id);
    const tasks = await getAllTasks(this.userData.colo_id);
    initCalendar(tasks, expenses, {
      initialView: 'timeGridWeek',
      headerToolbarLeft: 'timeGridWeek,listWeek'
    });
  }

  run() {
    this.el.innerHTML += this.render();

    this.initCalendar();
  }
};

export default CalendarController;

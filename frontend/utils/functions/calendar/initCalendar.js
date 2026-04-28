import { Calendar } from 'fullcalendar';
import formatDateISO8601 from '../formatDateISO8601';

function initCalendar(tasks, expenses, config) {
  /* Initialize the calendar
    * @param {Array} tasks
    * @param {Array} expenses
    * @param {Object} config
    *
    * @return {void}
   */
  let data;
  if (!tasks || !expenses || (tasks.length === 0 && expenses.length === 0)) {
    data = [];
  } else {
    data = tasks.map((task) => ({
      title: task.is_finished ? `✅ ${task.title}` : `❌ ${task.title}`,
      backgroundColor: task.priority === 1 ? '#ffeaef' : task.priority === 2 ? '#fff9eb' : '#f4f4f6',
      color: 'white',
      textColor: 'black',
      start: formatDateISO8601(new Date(task.start_date), true),
      end: formatDateISO8601(new Date(task.end_date), true)
    }));
    data.push(...expenses.map((expense) => ({
      title: `💰 ${expense.title}`,
      backgroundColor: '#f4f4f6',
      color: 'black',
      textColor: 'black',
      start: formatDateISO8601(new Date(expense.limit_date), true),
      allDay: true
    })));
  }

  const calendarEl = document.querySelector('.calendar');
  const calendar = new Calendar(calendarEl, {
    initialView: config.initialView || 'timeGridWeek',
    locale: 'fr',
    weekNumbers: true,
    nowIndicator: true,
    firstDay: 1,
    scrollTimeReset: false,
    scrollTime: `${new Date().getHours()}:00:00`,
    headerToolbar: {
      left: config.headerToolbarLeft || null
    },
    buttonText: {
      today: 'Aujourd\'hui',
      month: 'Mois',
      week: 'Semaine',
      day: 'Jour',
      list: 'Liste',
      year: 'Année'
    },
    titleFormat: {
      year: 'numeric',
      month: 'long'
    },
    weekText: 'S',
    events: data
  });
  calendar.render();
}

export default initCalendar;

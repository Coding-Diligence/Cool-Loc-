import axios from 'axios';
import viewDashboard from '../views/dashboard';
import viewExpenseCard from '../views/expenseCard';
import getAllTasks from '../../utils/functions/getAllTasks';
import initializeTaskModal from '../../utils/functions/tasks/initializeTaskModal';
import getTasksOfUser from '../../utils/functions/tasks/getTasksOfUser';
import Controller from './Controller';
import initModalToggle from '../../utils/functions/initModalToggle';
import showToast from '../../utils/functions/showToast';
import initCalendar from '../../utils/functions/calendar/initCalendar';
import fetchExpenses from '../../utils/functions/expenses/fetchExpenses';

const Dashboard = class extends Controller {
  constructor(userData) {
    super(userData);
    this.setPageTitle('Tableau de bord');
    this.run();
  }

  markAsPaid(e) {
    /* Mark an expense as paid
      * @param {Event} e
      *
      * @return {void}
     */
    e.preventDefault();
    const expenseId = e.target.getAttribute('expense-id');

    axios.put(`${process.env.API_URL}/expenses/expense/${expenseId}`, {
      user_id: this.userData.user_id,
      group_expense_id: parseInt(expenseId, 10)
    })
      .then((response) => {
        if (response.status === 200) {
          this.removeExpenseFromHTML(expenseId);
        }
      })
      .catch((error) => error);
  }

  markAsFinish(e) {
    /* Mark an expense as finished (paid by everyone)
      * @param {Event} e
      *
      * @return {void}
     */
    e.preventDefault();
    const expenseId = e.target.getAttribute('expense-id');

    axios.delete(`${process.env.API_URL}/expense/${expenseId}`, { withCredentials: true })
      .then((response) => {
        if (response.status === 200) {
          this.removeExpenseFromHTML(expenseId);
        }
      })
      .catch((error) => error);
  }

  removeExpenseFromHTML(expenseId) {
    /* Remove an expense from HTML
      * @param {Number} expenseId
      *
      * @return {void}
     */
    const expenseCard = document.querySelector(`.expenseToPayCard[expense-id="${expenseId}"]`);
    expenseCard.remove();

    const expensesSection = document.querySelector('#expenses-section');
    if (expensesSection.children.length === 2) {
      this.showNoExpenseMessage();
    }
  }

  addButtonListeners(expensesSection) {
    /* Add event listeners to mark as paid and mark as finish buttons
      * @param {Element} expensesSection
      * @return {void}
      * @side-effect {Element} expensesSection
     */
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
          mutation.addedNodes.forEach((node) => {
            if (node.nodeType === Node.ELEMENT_NODE) {
              const markAsPaidButton = node.querySelector('.mark-as-paid-button');
              const markAsFinishButton = node.querySelector('.mark-as-finish-button');
              if (markAsPaidButton) {
                markAsPaidButton.addEventListener('click', this.markAsPaid.bind(this));
              } else if (markAsFinishButton) {
                markAsFinishButton.addEventListener('click', this.markAsFinish.bind(this));
              }
            }
          });
        }
      });
    });
    observer.observe(expensesSection, { childList: true, subtree: true });
  }

  showNoExpenseMessage() {
    /* Show a message when there is no expense
      *
      * @return {void}
     */
    document.querySelector('.no-expense').classList.remove('is-hidden');
    document.querySelector('.no-expense').classList.add('is-flex');
    document.querySelector('#expenses-section').classList.remove('scrollMenu');
    document.querySelector('.addExpenseToPayCard').classList.add('is-hidden');
  }

  activateExpenseSection() {
    /* Activate the expense section: remove the no-expense message and show the expense section
      *
      * @return {void}
     */
    document.querySelector('.no-expense').classList.add('is-hidden');
    document.querySelector('.no-expense').classList.remove('is-flex');

    document.querySelector('.addExpenseToPayCard').classList.remove('is-hidden');
    document.querySelector('#expenses-section').classList.add('scrollMenu');
  }

  async fetchOwnerData(adminId) {
    /* Fetch the owner data of an expense
      * @param {Number} adminId
      *
      * @return {Object} ownerData
     */
    try {
      const response = await axios.get(`${process.env.API_URL}/user/${adminId}`);
      return response.data;
    } catch {
      return null;
    }
  }

  async fetchExpenseUsers(expenseId) {
    /* Fetch the users of an expense
      * @param {Number} expenseId
      *
      * @return {Array} expenseUsers
     */
    try {
      const response = await axios.get(`${process.env.API_URL}/expenses/users/${expenseId}`);
      return response.data;
    } catch {
      return null;
    }
  }

  async createExpenseData(expense, userId) {
    /* Create the data of an expense
      * @param {Object} expense
      * @param {Number} userId
      *
      * @return {Object} expenseData
     */
    const ownerData = await this.fetchOwnerData(expense.admin_id);
    if (!ownerData) return null;

    const expenseUsers = await this.fetchExpenseUsers(expense.expense_id);
    if (!expenseUsers) return null;

    const owner = expenseUsers.find((user) => user.user_id === ownerData.user_id);
    const haveNotPaid = expenseUsers.filter(
      (user) => user.finished_at === null && user.user_id !== ownerData.user_id
    );
    const havePaid = expenseUsers.filter(
      (user) => user.finished_at !== null && user.user_id !== ownerData.user_id
    );
    const amountPaid = havePaid.reduce((acc, user) => acc + user.user_amount, 0)
      + owner.user_amount;

    return {
      id: expense.expense_id,
      title: expense.title,
      total: expense.amount,
      amount: expense.user_amount,
      date: expense.limit_date,
      owner: ownerData.first_name,
      ownerId: ownerData.user_id,
      userId,
      haveNotPaid,
      havePaid,
      amountPaid
    };
  }

  renderExpenseCard(data, expensesSection) {
    /* Render an expense card
      * @param {Object} data
      * @param {Element} expensesSection
      *
      * @return {void}
     */
    expensesSection.innerHTML += viewExpenseCard(data);

    const daysUntilLimitDate = Math.floor((
      new Date(data.date) - new Date()) / (1000 * 60 * 60 * 24));

    if (daysUntilLimitDate <= 0) {
      const expenseCard = document.querySelector(`.expenseToPayCard[expense-id="${data.id}"] .expense-box`);
      expenseCard.style.border = '2px solid var(--bulma-danger)';
      document.querySelector(`.late-icon[expense-id="${data.id}"]`).classList.remove('is-hidden');
    }
  }

  async getGroupExpenses() {
    /* Get the group expenses
      *
      * @return {void}
     */
    const expensesSection = document.querySelector('#expenses-section');
    const userId = this.userData.user_id;

    const expensesData = await fetchExpenses(userId);
    if (!expensesData || expensesData.length === 0) {
      this.showNoExpenseMessage();
      return;
    }

    this.activateExpenseSection();

    // eslint-disable-next-line no-restricted-syntax
    for (const expense of expensesData) {
      const data = await this.createExpenseData(expense, userId);
      if (data) {
        this.renderExpenseCard(data, expensesSection);
      }
      this.addButtonListeners(expensesSection);
    }
  }

  createMessage() {
    /* Create a message
      *
      * @return {void}
     */
    const message = document.querySelector('#message-content-input').value;

    if (message === '') return;

    const messageData = {
      message,
      user_id: this.userData.user_id,
      colo_id: this.userData.colo_id
    };

    axios.post(`${process.env.API_URL}/message`, messageData)
      .then((response) => {
        if (response.status === 201) {
          document.querySelector('#message-modal-close').click();
          showToast('success', 'Le message a bien été envoyé !');
        }
      })
      .catch((error) => error);
  }

  render() {
    return `
      ${viewDashboard()}
    `;
  }

  async run() {
    this.el.innerHTML += this.render();

    await this.getGroupExpenses();
    await getTasksOfUser(this.userData);

    const initializePage = async () => {
      await initializeTaskModal(this.userData);

      const btn = document.querySelector('#showCreateMessageModal');
      const modalDlg = document.querySelector('#image-message-modal');
      const modalSaveBtn = document.querySelector('#message-modal-save');
      const modalCloseBtn = document.querySelector('#message-modal-close');
      const modalCancelBtn = document.querySelector('#message-modal-cancel');

      modalSaveBtn.addEventListener('click', () => {
        this.createMessage();
      });

      initModalToggle(btn, modalDlg, modalCloseBtn, modalCancelBtn);

      const expenses = await fetchExpenses(this.userData.user_id);
      const tasks = await getAllTasks(this.userData.colo_id);

      initCalendar(tasks, expenses, {
        initialView: 'timeGridDay'
      });
    };

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initializePage);
    } else {
      await initializePage();
    }
  }
};

export default Dashboard;

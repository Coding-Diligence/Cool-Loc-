import axios from 'axios';
import viewExpenses from '../views/expenses';
import Controller from './Controller';

const Expenses = class extends Controller {
  constructor(userData) {
    super(userData);

    this.run();
  }

  getExpensesOfUser() {
    /* Get expenses of user
      * @return {void}
     */
    axios.get(`${process.env.API_URL}/expenses/user/${this.userData.user_id}`)
      .then((response) => {
        this.putExpensesInTable(response.data.sort(
          (a, b) => b.id - a.id
        ));
        this.getStats(response.data);
      })
      .catch((error) => error);
  }

  putExpensesInTable(expenses) {
    /* Put expenses in table
      * @param {Array} expenses
      *
      * @return {void}
     */
    const table = document.querySelector('#expenses-table');

    if (Object.keys(expenses).length === 0) {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td colspan="6">Aucune dépense</td>
      `;
      table.appendChild(tr);
      return;
    }

    expenses.forEach((expense) => {
      const tr = document.createElement('tr');
      const expenseStatus = expense.finished_at !== null ? 'Payé' : (expense.archived === 1 ? 'Terminé' : 'À payer');
      tr.innerHTML = `
        <td class="is-hidden-touch has-text-centered">${expense.id}</td>
        <td>${expense.title}</td>
        <td class="has-text-centered">${(expense.user_amount).toFixed(2)}€</td>
        <td class="has-text-centered"><span class="tag is-primary">${expenseStatus}</span></td>
        <td class="has-text-centered">${expense.admin_first_name} ${expense.admin_last_name}</td>
        <td>${expense.finished_at !== null ? new Date(expense.finished_at).toLocaleString() : (expense.archived === 1 ? 'Terminé' : 'Pas encore payé')}</td>
      `;
      table.appendChild(tr);
    });
  }

  getStats(expenses) {
    /* Get stats of expenses
      * @param {Array} expenses
      *
      * @return {void}
     */
    if (Object.keys(expenses).length === 0) {
      return;
    }

    const total = expenses.filter(
      (expense) => expense.finished_at !== null
    ).reduce((acc, expense) => acc + expense.user_amount, 0);
    const average = Math.floor(total / expenses.length);
    const mostExpensive = expenses.reduce(
      (acc, expense) => (acc.user_amount > expense.user_amount ? acc : expense)
    );
    const leastExpensive = expenses.reduce(
      (acc, expense) => (acc.user_amount < expense.user_amount ? acc : expense)
    );
    const totalThisMonth = expenses.filter(
      (expense) => new Date(expense.finished_at).getMonth() === new Date().getMonth()
    ).reduce((acc, expense) => acc + expense.user_amount, 0);

    document.querySelector('#total').textContent = `${total.toFixed(2)}€`;
    document.querySelector('#average').textContent = `${average.toFixed(2)}€`;
    document.querySelector('#total-this-month').textContent = `${totalThisMonth.toFixed(2)}€`;
    document.querySelector('#most-expensive').textContent = `${mostExpensive.title} (${mostExpensive.user_amount.toFixed(2)}€)`;
    document.querySelector('#least-expensive').textContent = `${leastExpensive.title} (${leastExpensive.user_amount.toFixed(2)}€)`;
  }

  render() {
    return `
      ${viewExpenses()}
    `;
  }

  run() {
    this.el.innerHTML += this.render();

    this.getExpensesOfUser();
  }
};

export default Expenses;

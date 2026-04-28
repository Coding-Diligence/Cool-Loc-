import axios from 'axios';

async function fetchExpenses(userId) {
  /* Fetch all expenses from the API
   * @param {number} userId
   * @return {Array} expenses
   */
  try {
    const response = await axios.get(`${process.env.API_URL}/expenses/user/${userId}`, { withCredentials: true });
    if (response.status !== 200 || Object.keys(response.data).length === 0) {
      return null;
    }
    return response.data.filter(
      (expense) => expense.finished_at === null || expense.admin_id === userId
    ).filter((expense) => expense.archived === 0)
      .sort((a, b) => new Date(a.limit_date) - new Date(b.limit_date));
  } catch {
    return null;
  }
}

export default fetchExpenses;

import axios from 'axios';
import viewEditTaskModal from '../views/modals/editTaskModal';
import loadAllCategories from '../../utils/functions/loadAllCategories';
import Controller from './Controller';

const EditTask = class extends Controller {
  constructor(userData, params) {
    super(userData);
    this.params = params;
    this.run();
  }

  getTaskData() {
    /* Get task data
      * @return {Object}
     */
    return axios.get(`${process.env.API_URL}/task/${this.params.id}`)
      .then((response) => {
        if (response.status === 200) {
          return response.data;
        }
        return null;
      })
      .catch((error) => error);
  }

  fillInputWithData(data) {
    /* Fill input with task data
      * @param {Object} data
      *
      * @return {void}
     */
    document.querySelector('#name-input').value = data.title;
    document.querySelector('#description-input').value = data.description;
    document.querySelector('#priority-select').value = data.priority;
    document.querySelector('#categories-select').value = data.category_id;
  }

  render() {
    return `
      ${viewEditTaskModal()}
    `;
  }

  editTask() {
    /* Edit a task (in database with API)
      * @return {void}
     */
    const name = document.querySelector('#name-input').value;
    const description = document.querySelector('#description-input').value;
    const priority = document.querySelector('#priority-select').value;
    const category = document.querySelector('#categories-select').value;

    const apiUrl = `${process.env.API_URL}/task/${this.params.id}`;

    axios.put(apiUrl, {
      title: name,
      description,
      priority,
      category_id: category,
      id: this.params.id
    }, { withCredentials: true })
      .then((response) => {
        if (response.status === 200) {
          window.location.href = '/dashboard';
        }
      })
      .catch(() => {
        window.location.reload();
      });
  }

  async run() {
    this.el.innerHTML += this.render();

    const data = await this.getTaskData();

    if (data) {
      this.fillInputWithData(data);

      loadAllCategories();

      document.querySelector('.save-changes').addEventListener('click', () => {
        this.editTask();
      });
    } else {
      window.location.href = '/dashboard';
    }
  }
};

export default EditTask;

import axios from 'axios';
import SlimSelect from 'slim-select';
import buildDate from '../buildDate';
import incrementHour from '../incrementHour';
import showToast from '../showToast';
import spreadConfettis from "../spreadConfettis";

function addTask(userData, selectedDates, startTime) {
  /* Add a task to the database
    *
    * @return {void}
   */
  const name = document.querySelector('#name-input').value;
  const description = document.querySelector('#description-input').value;
  const priority = document.querySelector('#scope-select').value;

  if (!name || !description || !priority || selectedDates.length === 0) {
    if (!name) {
      document.querySelector('#name-input').classList.add('is-danger');
    }
    if (!description) {
      document.querySelector('#description-input').classList.add('is-danger');
    }
    return;
  }

  const startDate = buildDate(selectedDates[0], startTime);
  const endDate = buildDate(
    selectedDates[selectedDates.length - 1],
    incrementHour(startTime, 1)
  );

  const select = new SlimSelect({
    select: '#users-select'
  });
  const participants = select.getSelected();

  const category = document.querySelector('#categories-select');
  const categoryId = category.options[category.selectedIndex].value;

  axios.post(`${process.env.API_URL}/task`, {
    title: name,
    description,
    priority,
    category_id: categoryId,
    colo_id: userData.colo_id,
    start_date: startDate,
    end_date: endDate,
    participants
  }, { withCredentials: true })
    .then((response) => {
      if (response.status === 200) {
        document.querySelector('#modal-close').click();
        showToast('success', 'La tâche a bien été créée !');
        spreadConfettis();
      }
    })
    .catch((error) => error);
}

export default addTask;

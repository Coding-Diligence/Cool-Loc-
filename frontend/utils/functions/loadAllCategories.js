import axios from 'axios';

function loadAllCategories() {
  /* Load all categories of tasks
    *
    * @return {void}
   */
  const apiUrl = `${process.env.API_URL}/category`;

  axios.get(apiUrl, { withCredentials: true })
    .then((response) => {
      const select = document.querySelector('#categories-select');

      response.data.forEach((category) => {
        const option = document.createElement('option');
        option.value = category.id;
        option.text = category.title;
        select.appendChild(option);
      });
    })
    .catch((error) => error);
}

export default loadAllCategories;

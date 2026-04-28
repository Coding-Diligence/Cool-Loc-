import axios from 'axios';

async function getAllTasks(coloId) {
  /* Get all tasks from the API
  * @return {Array} tasks
  */
  const apiUrl = `${process.env.API_URL}/tasks/${coloId}`;

  try {
    const response = await axios.get(apiUrl);
    if (response.status === 200) {
      return response.data;
    }
    return [];
  } catch (error) {
    return [];
  }
}

export default getAllTasks;

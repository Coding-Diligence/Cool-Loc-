import axios from 'axios';
import SlimSelect from 'slim-select';

function loadAllParticipants(userData) {
  /* Load all participants of a colocation
    * @param {Number} coloId
    *
    * @return {void}
   */
  const coloId = userData.colo_id;
  if (!coloId) return;

  const apiUrl = `${process.env.API_URL}/users/${coloId}`;

  axios.get(apiUrl)
    .then((response) => {
      const slimSelect = new SlimSelect({
        select: '#users-select',
        settings: {
          placeholderText: 'Sélectionnez au moins un participant',
          closeOnSelect: false,
          showSearch: false,
          hideSelected: true
        }
      });

      const data = response.data.map((participant) => ({
        text: `${participant.first_name} ${participant.last_name}`,
        value: participant.id
      }));

      slimSelect.setData(data);
      slimSelect.setSelected(userData.user_id);
    })
    .catch((error) => error);
}

export default loadAllParticipants;

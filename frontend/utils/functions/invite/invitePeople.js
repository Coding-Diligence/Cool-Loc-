import axios from 'axios';
import Swal from 'sweetalert2';

async function invitePeople(userData) {
  /* Invite people to colocation by email, with API call and modal
    * @return {void}
   */
  axios.post(`${process.env.API_URL}/invitation`, {
    user_email: document.querySelector('#invite-email-input').value,
    invited_by: userData.user_id,
    colo_id: userData.colo_id
  })
    .then((response) => {
      if (response.status === 201) {
        Swal.fire({
          title: 'Invitation envoyée !',
          text: 'Votre invitation a bien été envoyée.',
          icon: 'success'
        });
        window.location.href = '/profile';
      }
    })
    .catch((error) => {
      if (error.response.status === 404) {
        Swal.fire({
          title: 'Erreur',
          text: 'Cet utilisateur n\'existe pas. Veuillez vérifier l\'adresse email.',
          icon: 'error'
        });
      } else if (error.response.status === 400) {
        Swal.fire({
          title: 'Erreur',
          text: error.response.data.message,
          icon: 'error'
        });
      }
    });
}

export default invitePeople;

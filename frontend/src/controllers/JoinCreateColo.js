import axios from 'axios';
import Swal from 'sweetalert2';
import viewJoinCreateColo from '../views/joinCreateColo';
import Controller from './Controller';

const JoinCreateColo = class extends Controller {
  constructor(userData) {
    super(userData);

    this.run();
  }

  createColo = async () => {
    /* Create a colocation
    * @return {void}
     */
    axios.post(`${process.env.API_URL}/colo/post/create`, {
      name: document.querySelector('#name-input').value,
      admin_id: this.userData.user_id
    })
      .then((response) => {
        if (response.status === 201) {
          window.location.href = '/dashboard';
        }
      })
      .catch((error) => error);
  };

  checkInvitation() {
    /* Check if user has an invitation
    * @return {void}
     */
    axios.get(`${process.env.API_URL}/invitation/${this.userData.user_id}`)
      .then((response) => {
        if (
          response.status === 200
          && response.data !== null
          && Object.keys(response.data).length !== 0
        ) {
          Swal.fire({
            title: 'Vous avez reçu une invitation !',
            text: `${response.data.first_name} ${response.data.last_name[0]}. vous a invité à rejoindre ${response.data.colo_name}. Acceptez-vous ?`,
            icon: 'success',
            confirmButtonText: `Rejoindre ${response.data.colo_name}`,
            cancelButtonText: 'Refuser',
            customClass: {
              confirmButton: 'is-primary',
              cancelButton: 'is-secondary'
            },
            allowOutsideClick: () => !Swal.isLoading()
          }).then((result) => {
            if (result.isConfirmed) {
              axios.put(`${process.env.API_URL}/user`, {
                id: this.userData.user_id,
                colo_id: response.data.colo_id
              })
                .then((res) => {
                  if (res.status === 200) {
                    axios.delete(`${process.env.API_URL}/invitation/${this.userData.user_id}`);
                    window.location.href = '/dashboard';
                    Swal.fire({
                      title: 'Bienvenue !',
                      text: 'Vous avez rejoint la colocation avec succès.',
                      icon: 'success'
                    });
                  }
                })
                .catch((error) => error);
            }
          });
        }
      });
  }

  render() {
    return `
      ${viewJoinCreateColo()}
    `;
  }

  async run() {
    this.el.innerHTML += this.render();

    this.checkInvitation();

    const createColoButton = document.querySelector('#create-colo-button');
    createColoButton.addEventListener('click', (e) => {
      e.preventDefault();
      this.createColo();
    });
  }
};

export default JoinCreateColo;

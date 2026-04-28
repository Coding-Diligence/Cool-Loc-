import axios from 'axios';
import Swal from 'sweetalert2';
import viewProfile from '../views/profile';
import Notification from './Notification';
import Controller from './Controller';
import checkAuthFields from '../../utils/functions/auth/checkAuthFields';
import initInvitePeopleModal from '../../utils/functions/invite/initInvitePeopleModal';
import initModalToggle from '../../utils/functions/initModalToggle';

const Profile = class extends Controller {
  constructor(userData) {
    super(userData);

    this.run();
  }

  fillEditForm = (data) => {
    /* Fill edit form with user data
      * @param {Object} data
      *
      * @return {void}
     */
    document.querySelector('#first-name-input').value = data.first_name;
    document.querySelector('#last-name-input').value = data.last_name;
    document.querySelector('#email-input').value = data.email;
  };

  editUserProfile = async () => {
    /* Edit user profile
      * @return {void}
     */
    let authorized = true;

    const userId = this.userData.user_id;
    const firstName = document.querySelector('#first-name-input').value;
    const lastName = document.querySelector('#last-name-input').value;
    const email = document.querySelector('#email-input').value;
    const oldPassword = document.querySelector('#old-password-input').value;
    const newPassword = document.querySelector('#new-password-input').value;

    if (!oldPassword && newPassword) {
      const noOldPasswordWarningLabel = document.querySelector('#no-old-password-warning-label');
      noOldPasswordWarningLabel.classList.remove('is-hidden');
      return;
    }

    if (oldPassword && newPassword) {
      const apiUrl = `${process.env.API_URL}/auth/login`;

      await axios.post(apiUrl, {
        email,
        password: oldPassword
      }).catch(() => {
        authorized = false;
        const incorrectPasswordLabel = document.querySelector('#incorrect-password-warning-label');
        incorrectPasswordLabel.classList.remove('is-hidden');
      });
    }

    if (firstName && lastName && email && authorized) {
      const data = {
        id: userId,
        first_name: firstName,
        last_name: lastName,
        email
      };
      if (oldPassword && newPassword) {
        data.password = newPassword;
      }

      await axios.put(`http://localhost:8080/user/${userId}`, data);

      window.location.href = '/profile';
    }
  };

  deleteAccount = async () => {
    /* Delete user account
      * @return {void}
     */
    document.getElementById('deleteAccountButton').addEventListener('click', () => {
      Swal.fire({
        title: 'Êtes-vous sûr ?',
        text: 'Ce changement n\'est pas réversible !',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Supprimer mon compte définitivement',
        cancelButtonText: 'Annuler',
        customClass: {
          confirmButton: 'is-primary',
          cancelButton: 'is-secondary'
        },
        showLoaderOnConfirm: true,
        // eslint-disable-next-line consistent-return
        preConfirm: async () => {
          try {
            await fetch(`http://localhost:8080/user/${this.userData.user_id}`, {
              method: 'DELETE',
              headers: {
                'Content-Type': 'application/json'
              }
            });
            localStorage.removeItem('token');
            return Swal.showValidationMessage();
          } catch (error) {
            Swal.showValidationMessage(`
              Request failed: ${error}
            `);
          }
        },
        allowOutsideClick: () => !Swal.isLoading()
      }).then((result) => {
        if (result.isConfirmed) {
          Swal.fire({
            title: 'À bientôt !',
            text: 'Votre compte a été supprimé. Vous allez être redirigé vers la page d\'accueil.',
            icon: 'success'
          });
          setTimeout(() => {
            window.location.href = '/logout';
          }, 3000);
        }
      });
    });
  };

  deleteColo = async () => {
    /* Delete colocation (only for admin), with API call and confirmation modal
      * @return {void}
     */
    document.getElementById('deleteColoButton').addEventListener('click', () => {
      if (this.userData.user_id !== this.userData.colo_admin_id) {
        Swal.fire({
          title: 'Erreur',
          text: 'Vous n\'êtes pas l\'administrateur de cette colocation.',
          icon: 'error'
        });
        return;
      }

      Swal.fire({
        title: 'Êtes-vous sûr ?',
        text: 'Ce changement n\'est pas réversible !',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Supprimer ma colocation définitivement',
        cancelButtonText: 'Annuler',
        customClass: {
          confirmButton: 'is-primary',
          cancelButton: 'is-secondary'
        },
        showLoaderOnConfirm: true,
        // eslint-disable-next-line consistent-return
        preConfirm: async () => {
          try {
            await fetch(`http://localhost:8080/colo/${this.userData.colo_id}`, {
              method: 'DELETE',
              headers: {
                'Content-Type': 'application/json'
              }
            });
            return Swal.showValidationMessage();
          } catch (error) {
            Swal.showValidationMessage(`
              Request failed: ${error}
            `);
          }
        },
        allowOutsideClick: () => !Swal.isLoading()
      }).then((result) => {
        if (result.isConfirmed) {
          Swal.fire({
            title: 'À bientôt !',
            text: 'Votre colocation a été supprimée.',
            icon: 'success'
          });
          setTimeout(() => {
            window.location.href = '/join-create-colo';
          }, 3000);
        }
      });
    });
  };

  leaveColocation = async () => {
    /* Leave colocation (only for members), with API call and confirmation modal
      * @return {void}
     */
    document.getElementById('leaveColocationButton').addEventListener('click', () => {
      Swal.fire({
        title: 'Êtes-vous sûr ?',
        text: 'Vous ne pourrez pas revenir si on ne vous réinvite pas !',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Quitter ma colocation',
        cancelButtonText: 'Annuler',
        customClass: {
          confirmButton: 'is-primary',
          cancelButton: 'is-secondary'
        },
        showLoaderOnConfirm: true,
        // eslint-disable-next-line consistent-return
        preConfirm: async () => {
          try {
            axios.post(`${process.env.API_URL}/colo/post/leave`, {
              token: this.userData.token
            })
              .then((response) => {
                if (response.status === 200) {
                  window.location.href = '/dashboard';
                }
              });
            return Swal.showValidationMessage();
          } catch (error) {
            Swal.showValidationMessage(`
              Request failed: ${error}
            `);
          }
        },
        allowOutsideClick: () => !Swal.isLoading()
      }).then((result) => {
        if (result.isConfirmed) {
          Swal.fire({
            title: 'À bientôt !',
            text: 'Votre compte a été supprimé. Vous allez être redirigé vers la page d\'accueil.',
            icon: 'success'
          });
          setTimeout(() => {
            window.location.href = '/logout';
          }, 3000);
        }
      });
    });
  };

  render() {
    return `
      ${viewProfile(this.userData)}
    `;
  }

  async fillNotificationsSection() {
    const notificationSection = document.querySelector('.notifications-section');
    let notificationsData = await super.getNotifications();
    notificationsData = notificationsData.sort(
      (a, b) => new Date(b.created_at) - new Date(a.created_at)
    );

    const notificationClass = new Notification('primary');
    notificationsData.forEach((notification) => {
      notificationSection.innerHTML += notificationClass.showSingleNotification(notification);
    });
  }

  initEditProfileModal = () => {
    /* Initialize edit profile modal
      * @return {void}
     */
    const btn = document.querySelector('#showModal');
    const modalDlg = document.querySelector('#image-modal');
    const modalSaveBtn = document.querySelector('#modal-save');
    const modalCloseBtn = document.querySelector('#modal-close');
    const modalCancelBtn = document.querySelector('#modal-cancel');

    modalSaveBtn.addEventListener('click', () => {
      this.editUserProfile();
    });

    initModalToggle(btn, modalDlg, modalCloseBtn, modalCancelBtn);
  };

  async run() {
    this.el.innerHTML += this.render();

    const initializePage = async () => {
      this.initEditProfileModal();
      initInvitePeopleModal(this.userData);

      checkAuthFields(document, 'edit-profile', null, 'new-password-input');
    };

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initializePage);
    } else {
      await initializePage();
      await this.deleteAccount();
      if (this.userData.user_id === this.userData.colo_admin_id) {
        await this.deleteColo();
      }
      await this.leaveColocation();
      this.fillEditForm(this.userData);
    }
    await this.fillNotificationsSection();
  }
};

export default Profile;

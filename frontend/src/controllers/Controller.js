import axios from 'axios';
import viewNav from '../views/layout/nav';

const Controller = class {
  constructor(userData) {
    this.el = document.querySelector('#root');
    this.userData = userData;
    this.runInit();
  }

  setPageTitle(title) {
    /* Set the page title
      * @param {string} title
      *
      * @return {void}
     */
    document.title = title ? `${title} - CoolLoc` : 'CoolLoc';
  }

  async getNotifications() {
    /* Get notifications of user
      * @return {Array}
     */
    let data;
    await axios
      .get(`${process.env.API_URL}/message/user/${this.userData.user_id}`)
      .then((response) => {
        data = response.data;
      })
      .catch(() => {
        data = null;
      });
    return data;
  }

  showNoUnreadNotifications() {
    /* Show a message when there is no unread notification
      * @return {void}
     */
    const notificationBell = document.querySelector('.notificationBell');
    notificationBell.classList.remove('fa-bounce');
    document.querySelector('.notifications').innerHTML = '<p class="dropdown-item">Aucun nouveau message</p>';
  }

  showNotifications(notificationData) {
    /* Show notifications
      * @param {Array} notificationData
      *
      * @return {void}
     */
    if (!notificationData || notificationData.length === 0) {
      this.showNoUnreadNotifications();
      return;
    }
    const unreadNotifications = notificationData.filter(
      (notification) => !notification.seen_at
    );
    if (unreadNotifications.length > 0) {
      const notificationBell = document.querySelector('.notificationBell');
      notificationBell.classList.add('fa-bounce');
    } else {
      this.showNoUnreadNotifications();
      return;
    }

    const notificationsEle = document.querySelector('.notifications');
    notificationsEle.innerHTML = '';
    unreadNotifications.forEach((notification) => {
      notificationsEle.innerHTML += `
        <div class="message" message-id="${notification.message_id}">
          <div class="message-header">
            <span class="icon"><i class="fa-solid fa-comments"></i></span><p><strong>${notification.author_first_name} ${notification.author_last_name}</strong></p>
            <button class="read fa-regular fa-circle-check" aria-label="delete"></button>
          </div>
          <div class="message-body">
            ${notification.message}
          </div>
        </div>
      `;
    });
    const readButtons = document.querySelectorAll('.read');
    readButtons.forEach((button) => {
      button.addEventListener('click', (e) => {
        this.markAsRead(e);
      });
    });
  }

  markAsRead(e) {
    /* Mark a message as read
      * @param {Event} e
      *
      * @return {void}
     */
    const eleToDelete = e.target.parentElement.parentElement;
    const messageId = eleToDelete.getAttribute('message-id');
    eleToDelete.remove();
    axios
      .put(`${process.env.API_URL}/message/user`, {
        message_id: messageId,
        user_id: this.userData.user_id
      })
      .then(async (response) => {
        if (response.status === 200) {
          const allNotifications = await this.getNotifications();
          this.showNotifications(allNotifications);
        }
      })
      .catch((error) => error);
  }

  renderNav() {
    return `
      ${viewNav(this.userData)}
    `;
  }

  async runInit() {
    this.el.innerHTML = this.renderNav();
    if (this.userData && this.userData.colo_id) {
      const notifications = await this.getNotifications();
      this.showNotifications(notifications);
    }
  }
};

export default Controller;

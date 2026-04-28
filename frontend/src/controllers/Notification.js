import viewNotification from '../views/notification';

const Notification = class {
  constructor(style) {
    this.style = style;
  }

  showSingleNotification(data) {
    /* Show  a notification
      * @param {Object} data
      *
      * @return {String}

     */
    return this.render(data);
  }

  render(data) {
    return `${viewNotification(data, this.style)}`;
  }
};

export default Notification;

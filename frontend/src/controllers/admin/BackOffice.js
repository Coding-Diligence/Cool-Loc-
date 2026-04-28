import viewBackOffice from '../../views/admin/backoffice';
import Controller from '../Controller';

const BackOffice = class extends Controller {
  constructor(userData) {
    super(userData);
    this.setPageTitle('Back Office');

    if (!userData.is_admin) {
      window.location.href = '/404';
    }

    this.run();
  }

  render(data) {
    return `
      ${viewBackOffice(data)}
    `;
  }

  getAllDatas() {
    return {
      users: 0,
      colos: 0,
      expenses: 0,
      tasks: 0
    };
  }

  run() {
    const data = this.getAllDatas();
    this.el.innerHTML += this.render(data);
  }
};

export default BackOffice;

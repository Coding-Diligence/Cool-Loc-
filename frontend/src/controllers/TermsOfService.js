import viewTOS from '../views/termsOfService';
import Controller from './Controller';

const TermsOfService = class extends Controller {
  constructor(userData) {
    super(userData);
    this.setPageTitle('Conditions d\'utilisation');

    this.run();
  }

  render() {
    return `
      ${viewTOS()}
    `;
  }

  run() {
    this.el.innerHTML += this.render();
  }
};

export default TermsOfService;

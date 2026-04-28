import viewError404 from '../views/404';
import viewNav from '../views/layout/nav';

const Error404 = class {
  constructor() {
    this.el = document.querySelector('#root');

    this.run();
  }

  render(hasSession) {
    return `
      ${viewNav(undefined)}
      ${viewError404(hasSession)}
    `;
  }

  run() {
    const hasSession = !!localStorage.getItem('token');
    this.el.innerHTML = this.render(hasSession);
  }
};

export default Error404;

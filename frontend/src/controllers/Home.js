import viewHome from '../views/home';
import Controller from './Controller';

const Home = class extends Controller {
  constructor(userData) {
    super(userData);

    this.run();
  }

  render(isLogged) {
    return `
      ${viewHome(isLogged)}
    `;
  }

  run() {
    const isLogged = !!this.userData;
    this.el.innerHTML += this.render(isLogged);
  }
};

export default Home;

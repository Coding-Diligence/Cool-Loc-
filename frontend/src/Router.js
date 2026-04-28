import axios from 'axios';
import Error404 from './controllers/Error404';
import burgerMenu from '../utils/functions/burgerMenu';
import Logout from './controllers/Logout';

const Router = class {
  constructor(routes = []) {
    this.path = window.location.pathname;
    this.params = !window.location.search ? {} : Object.fromEntries(
      window.location.search
        .split('?')[1]
        .split('&')
        .map((param) => param.split('='))
    );
    this.routes = routes;

    this.run();
  }

  async startController() {
    let ifExist = false;

    for (let i = 0; i < this.routes.length; i += 1) {
      const route = this.routes[i];

      if (route.url === this.path) {
        ifExist = true;

        if (route.private && !localStorage.getItem('token')) {
          window.location.href = '/login';
          return;
        }

        if (this.path === '/logout') new Logout(undefined, this.params);

        if (localStorage.getItem('token')) {
          await axios.get(`${process.env.API_URL}/auth/token/`, {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`
            }
          })
            .then((response) => {
              if (response.status === 200) {
                if (!response.data.colo_id && this.path !== '/join-create-colo') {
                  window.location.href = '/join-create-colo';
                  return;
                }
                if (response.data.colo_id && (this.path === '/login' || this.path === '/register' || this.path === '/join-create-colo')) {
                  window.location.href = '/dashboard';
                  return;
                }
                const Controller = route.controller;
                new Controller(response.data, this.params);
                burgerMenu();
              }
            })
            .catch(() => {
              window.location.href = '/login';
            });
        } else {
          const Controller = route.controller;
          new Controller(undefined, this.params);
        }
        break;
      }
    }

    if (!ifExist) {
      new Error404();
    }
  }

  run() {
    this.startController();
  }
};

export default Router;

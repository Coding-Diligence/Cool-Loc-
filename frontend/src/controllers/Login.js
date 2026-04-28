import axios from 'axios';
import viewLogin from '../views/login';
import checkAuthFields from '../../utils/functions/auth/checkAuthFields';
import Controller from './Controller';

const Login = class extends Controller {
  constructor(userData) {
    super(userData);

    this.run();
  }

  render() {
    return `
      ${viewLogin()}
    `;
  }

  login() {
    /* Handle login
    * @return {void}
     */
    const form = document.querySelector('#login-form');

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const email = document.querySelector('#email-input').value;
      const password = document.querySelector('#password-input').value;

      const apiUrl = `${process.env.API_URL}/auth/login`;

      axios.post(apiUrl, {
        email,
        password
      }, {
        withCredentials: true
      }).then((response) => {
        if (response.status === 200) {
          localStorage.setItem('token', response.data.token);
          window.location.href = '/dashboard';
        }
      })
        .catch((error) => {
          if (error.response.status === 401 || error.response.status === 404) {
            document.querySelector('#email-password-incorrect-text').classList.remove('is-hidden');
          }
        });
    });
  }

  run() {
    this.el.innerHTML += this.render();
    this.login();
    checkAuthFields(document, 'login', 'email-input', 'password-input');
  }
};

export default Login;

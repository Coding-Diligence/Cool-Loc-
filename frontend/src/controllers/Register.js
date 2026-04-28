import axios from 'axios';
import viewRegister from '../views/register';
import checkAuthFields from '../../utils/functions/auth/checkAuthFields';
import Controller from './Controller';

const Register = class extends Controller {
  constructor(userData) {
    super(userData);

    this.run();
  }

  render() {
    return `
      ${viewRegister()}
    `;
  }

  register() {
    /* Handle register form and API call
      * @return {void}
     */
    const form = document.querySelector('#register-form');

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const firstName = document.querySelector('#first-name-input').value;
      const lastName = document.querySelector('#last-name-input').value;
      const email = document.querySelector('#email-input').value;
      const password = document.querySelector('#password-input').value;

      const apiUrl = `${process.env.API_URL}/auth/register`;

      axios.post(apiUrl, {
        first_name: firstName,
        last_name: lastName,
        email,
        password,
        colo_id: null
      }, {
        withCredentials: true
      }).then((response) => {
        if (response.status === 200) {
          localStorage.setItem('token', response.data.token);
          window.location.href = '/dashboard';
        }
      })
        .catch(() => {
          window.location.href = '/register';
        });
    });
  }

  run() {
    this.el.innerHTML += this.render();
    this.register();
    checkAuthFields(document, 'register', 'email-input', 'password-input');
  }
};

export default Register;

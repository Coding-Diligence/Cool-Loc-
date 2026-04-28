import isEmailValid from './isEmailValid';
import isPasswordValid from './isPasswordValid';

function checkInputs(form, email, password) {
  /*
  * Check if the email and password are valid
  * @param {string} form - The form name
  * @param {string} email - The email value
  * @param {string} password - The password value
  * @return {void}
   */
  if (email !== null && password !== null) {
    document.querySelector(`.${form}-button`).disabled = !(isEmailValid(email) && isPasswordValid(password));
  } else if (email !== null) {
    document.querySelector(`.${form}-button`).disabled = !isEmailValid(email);
  } else if (password !== null) {
    document.querySelector(`.${form}-button`).disabled = !isPasswordValid(password);
  }
}

function checkEmailInput(document, form, emailInput) {
  /*
  * Check if the email is valid
  * @param {string} document - The document object
  * @param {string} form - The form name
  * @param {string} emailInput - The email input
  * @return {void}
   */
  const emailWarning = document.getElementById('email-warning');
  const emailWarningLabel = document.getElementById('email-warning-label');

  if (isEmailValid(emailInput.value) || emailInput.value === '') {
    if (emailInput.value !== '') {
      emailInput.classList.add('is-success');
    }
    emailInput.classList.remove('is-danger');
    emailWarning.classList.add('is-hidden');
    emailWarningLabel.classList.add('is-hidden');
  } else {
    emailInput.classList.add('is-danger');
    emailInput.classList.remove('is-success');
    emailWarning.classList.remove('is-hidden');
    emailWarningLabel.classList.remove('is-hidden');
  }
}

function checkPasswordInput(document, form, passwordInput) {
  /* Check if the password is valid
  * @param {string} document - The document object
  * @param {string} form - The form name
  * @param {string} passwordInput - The password input
  * @return {void}
   */

  const passwordWarning = document.getElementById('password-warning');
  const passwordWarningLabel = document.getElementById('password-warning-label');

  if (isPasswordValid(passwordInput.value) || passwordInput.value === '') {
    if (passwordInput.value !== '') {
      passwordInput.classList.add('is-success');
    }
    passwordInput.classList.remove('is-danger');
    passwordWarning.classList.add('is-hidden');
    passwordWarningLabel.classList.add('is-hidden');
  } else {
    passwordInput.classList.add('is-danger');
    passwordInput.classList.remove('is-success');
    passwordWarning.classList.remove('is-hidden');
    passwordWarningLabel.classList.remove('is-hidden');
  }
}

function checkAuthFields(document, form, emailInputId, passwordInputId) {
  /* Check the email and password fields
  * @param {string} document - The document object
  * @param {string} form - The form name
  * @param {string} emailInputId - The email input id
  * @param {string} passwordInputId - The password input id
  *
  * @return {void}
   */

  const hasEmail = emailInputId !== null || passwordInputId === null;
  const hasPassword = emailInputId === null || passwordInputId !== null;

  const emailInput = document.getElementById(emailInputId) || null;
  const passwordInput = document.getElementById(passwordInputId) || null;

  if (hasEmail) {
    emailInput.addEventListener('input', () => {
      checkEmailInput(document, form, emailInput);
      checkInputs(form, emailInput.value, passwordInput ? passwordInput.value : null);
    });
  }
  if (hasPassword) {
    passwordInput.addEventListener('input', () => {
      checkPasswordInput(document, form, passwordInput);
      checkInputs(form, emailInput ? emailInput.value : null, passwordInput.value);
    });
  }
}

export default checkAuthFields;

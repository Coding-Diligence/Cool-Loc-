function isEmailValid(email) {
  /* Function to check if a password is valid
  *  @param {String} email - The email to check
  *
  * @returns {Boolean} - True if the email is valid, false otherwise
  * */
  const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email);
}

export default isEmailValid;

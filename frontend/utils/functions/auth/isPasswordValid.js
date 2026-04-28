function isPasswordValid(password) {
  /* Function to check if a password is valid
  * (at least 8 characters, min 1 uppercase, min 1 lowercase, min 1 number, min 1 special character)
  *  @param {String} password - The password to check
  *
  * @returns {Boolean} - True if the password is valid, false otherwise
  * */
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  return passwordRegex.test(password);
}

export default isPasswordValid;

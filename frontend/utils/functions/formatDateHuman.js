function formatDateHuman(date, withHours) {
  /* Function to format a date to the format YYYY-MM-DD
  *  @param {Date} date - The date to format
  *
  * @returns {String} - The formatted date in the format DD MMMM YYYY
  * */
  let options;
  if (withHours) {
    options = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric'
    };
  } else {
    options = { year: 'numeric', month: 'long', day: 'numeric' };
  }
  return new Date(date).toLocaleDateString('fr-FR', options);
}

export default formatDateHuman;

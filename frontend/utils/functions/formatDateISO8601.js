function formatDateISO8601(date, withHours) {
  /* Function to format a date to the format YYYY-MM-DD
  *  @param {Date} date - The date to format
  * @param {Boolean} withHours - Whether to include the hours in the formatted date
  *
  * @returns {String} - The formatted date in the format YYYY-MM-DD hh:mm:ss
  * */
  if (withHours) {
    // YYYY-MM-DD HH:MM:SS
    return `${date.toISOString().split('T')[0]} ${date.toTimeString().split(' ')[0]}`;
  }
  const offset = date.getTimezoneOffset();
  const newDate = new Date(date.getTime() - (offset * 60 * 1000));
  return newDate.toISOString().split('T')[0];
}

export default formatDateISO8601;

function buildDate(date, time) {
  /* Function to create a date in the format YYYY-MM-DD hh:mm:ss with the date and time
  *  @param {Date} date - The date to format
  *  @param {String} time - The time to format
  *
  * @returns {String} - The formatted date in the format YYYY-MM-DD hh:mm:ss
  * */
  return `${date} ${time}`;
}

export default buildDate;

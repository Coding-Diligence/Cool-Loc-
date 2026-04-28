function incrementHour(hour, increment) {
  /* Function to increment an hour by a given value
  *  @param {String} hour - The hour to increment
  * @param {Number} increment - The value to increment the hour by
  *
  * @returns {String} - The incremented hour
  * */
  const [hours, minutes] = hour.split(':').map(Number);
  const newHour = (hours + increment) % 24;
  return `${newHour}:${minutes < 10 ? `0${minutes}` : minutes}`;
}

export default incrementHour;

function getDaysSince(date, onlyDays) {
  /* Function to show the time since a date.
  * eg: il y a 2 jours, il y a 1 an, 3 mois et 4 jours, il y a 378 jours (if onlyDays is true)
  *  @param {Date} date - The date to format
  *
  * @returns {String} - The formatted amount of time since the date
  * */

  const now = new Date();
  const diff = now - date;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const months = Math.floor(days / 30);
  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;
  const remainingDays = days % 30;

  if (onlyDays) {
    return days === 0 ? 'aujourd\'hui' : `il y a ${days} jour${days > 1 ? 's' : ''}`;
  }

  if (years > 0) {
    return `il y a${years} an${years > 1 ? 's' : ''}, ${remainingMonths} mois et ${remainingDays} jour${remainingDays > 1 ? 's' : ''}`;
  }
  if (months > 0) {
    return `il y a ${months} mois et ${remainingDays} jour${remainingDays > 1 ? 's' : ''}`;
  }
  return `il y a ${days} jour${days > 1 ? 's' : ''}`;
}

export default getDaysSince;

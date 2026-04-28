function getRelativeTime(date) {
  /* Function to get the relative time between now and a given date
  *  @param {Date} date - The date to compare to now
  *
  * @returns {String} - The relative time between now and the given date
   */
  const rtf = new Intl.RelativeTimeFormat('fr', { numeric: 'auto' });

  const now = new Date();
  const diffInMs = date - now;
  const diffs = [
    { unit: 'year', ms: 365 * 24 * 60 * 60 * 1000 },
    { unit: 'month', ms: 30 * 24 * 60 * 60 * 1000 },
    { unit: 'week', ms: 7 * 24 * 60 * 60 * 1000 },
    { unit: 'day', ms: 24 * 60 * 60 * 1000 },
    { unit: 'hour', ms: 60 * 60 * 1000 },
    { unit: 'minute', ms: 60 * 1000 },
    { unit: 'second', ms: 1000 }
  ];

  // eslint-disable-next-line no-restricted-syntax
  for (const { unit, ms } of diffs) {
    const diff = Math.round(diffInMs / ms);
    if (diff !== 0) {
      return rtf.format(diff, unit);
    }
  }
  return rtf.format(0, 'second');
}

export default getRelativeTime;

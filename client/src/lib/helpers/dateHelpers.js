
/**
 * Checks if a product is less than X days old (default: 30 days)
 * @param {string | Date} createdAt - ISO date string or Date object
 * @param {number} daysThreshold - Number of days to consider as "new"
 * @returns {boolean}
 */
export function isProductNew(createdAt, daysThreshold = 30) {
  if (!createdAt) return false;

  const createdDate = new Date(createdAt);
  const currentDate = new Date();

  const timeDiff = currentDate - createdDate;
  const dayDiff = timeDiff / (1000 * 60 * 60 * 24);

  return dayDiff <= daysThreshold;
}

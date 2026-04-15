// lib/helpers.js
// Shared utility functions used across pages and components.

/**
 * Determines a student's status string based on their average marks
 * and attendance percentage.
 *
 * Priority order:
 *   1. Low Attendance  → attendance < 75%
 *   2. At Risk         → avg marks < 40
 *   3. Good            → everything else
 *
 * @param {number|null} avgMarks           - Average mark (0–100)
 * @param {number|null} attendancePct      - Attendance percentage (0–100)
 * @returns {string} 'Good' | 'At Risk' | 'Low Attendance'
 */
export function calculateStatus(avgMarks, attendancePct) {
  if (attendancePct === null || attendancePct === undefined || attendancePct < 75) {
    return 'Low Attendance'
  }
  if (avgMarks === null || avgMarks === undefined || avgMarks < 40) {
    return 'At Risk'
  }
  return 'Good'
}

/**
 * Formats a decimal number as a percentage string with one decimal place.
 *
 * @param {number|null} value - Numeric value (e.g. 87.3)
 * @returns {string} e.g. "87.3%" or "N/A"
 */
export function formatPercentage(value) {
  if (value === null || value === undefined) return 'N/A'
  return `${parseFloat(value).toFixed(1)}%`
}

/**
 * Formats an ISO date string (or Date object) into a human-readable date.
 *
 * @param {string|Date} dateStr - Date value
 * @returns {string} e.g. "Jan 15, 2024"
 */
export function formatDate(dateStr) {
  if (!dateStr) return ''
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

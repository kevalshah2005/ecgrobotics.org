// Days are handled as "YYYY-MM-DD" text, which compares and sorts as it stands.
const pad = (n) => String(n).padStart(2, '0')
export const keyFrom = (year, month, day) => `${year}-${pad(month)}-${pad(day)}`
export const keyOf = (date) => keyFrom(date.getFullYear(), date.getMonth() + 1, date.getDate())

// Today's date as "YYYY-MM-DD" text, in the user's own time zone.
export function getTodayString() {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, "0") // months start at 0
  const day = String(today.getDate()).padStart(2, "0")
  return year + "-" + month + "-" + day
}

// "2026-12-28" → "28 Dec 2026"
export function formatDate(dateString) {
  const date = new Date(dateString + "T00:00:00") // read as local midnight
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })
}

// "YYYY-MM-DD" strings sort like dates, so < works for comparing them.
export function isOverdue(dateString) {
  return dateString < getTodayString()
}

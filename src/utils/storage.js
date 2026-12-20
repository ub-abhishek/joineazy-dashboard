import seedAssignments from "../data/assignments"

const STORAGE_KEY = "assignments"

// Read assignments. First visit (nothing saved yet) → use the seed data.
export function loadAssignments() {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved === null) {
    return seedAssignments
  }
  return JSON.parse(saved)   // text → array (throws if the text is broken)
}

// Save the whole array as text.
export function saveAssignments(assignments) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(assignments))
}
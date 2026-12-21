import { useState } from "react"
import ProgressBar from "./ProgressBar"
import EmptyState from "./EmptyState"
import StudentAssignmentCard from "./StudentAssignmentCard"

// Everything a student sees after logging in.
function StudentView({ user, assignments, onSubmit }) {
  const [filter, setFilter] = useState("all") // "all", "pending" or "submitted"

  // Only the assignments given to this student
  const myAssignments = assignments.filter((assignment) =>
    assignment.assignedTo.includes(user.id)
  )

  // Count how many of them this student has submitted
  let submittedCount = 0
  for (const assignment of myAssignments) {
    if (assignment.submittedBy.includes(user.id)) {
      submittedCount = submittedCount + 1
    }
  }

  // Apply the filter buttons
  const visibleAssignments = myAssignments.filter((assignment) => {
    const isSubmitted = assignment.submittedBy.includes(user.id)
    if (filter === "pending") {
      return !isSubmitted
    }
    if (filter === "submitted") {
      return isSubmitted
    }
    return true // "all"
  })

  // Earliest due date first. slice() makes a copy so we don't change the original.
  const sortedAssignments = visibleAssignments.slice()
  sortedAssignments.sort((a, b) => a.dueDate.localeCompare(b.dueDate))

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-800">My Assignments</h2>

      <div className="mt-4 rounded-lg bg-white p-5 shadow">
        <ProgressBar done={submittedCount} total={myAssignments.length} label="Submitted" />
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <FilterButton label="All" value="all" filter={filter} setFilter={setFilter} />
        <FilterButton label="Pending" value="pending" filter={filter} setFilter={setFilter} />
        <FilterButton label="Submitted" value="submitted" filter={filter} setFilter={setFilter} />
      </div>

      <div className="mt-4 flex flex-col gap-4">
        {myAssignments.length === 0 && <EmptyState message="No assignments yet." />}
        {myAssignments.length > 0 && sortedAssignments.length === 0 && (
          <EmptyState message="No assignments match this filter." />
        )}
        {sortedAssignments.map((assignment) => (
          <StudentAssignmentCard
            key={assignment.id}
            assignment={assignment}
            isSubmitted={assignment.submittedBy.includes(user.id)}
            onSubmit={onSubmit}
          />
        ))}
      </div>
    </div>
  )
}

// Small button used for the All / Pending / Submitted filter
function FilterButton({ label, value, filter, setFilter }) {
  let className = "rounded-full px-4 py-1 text-sm bg-white text-slate-700 shadow hover:bg-slate-50"
  if (filter === value) {
    className = "rounded-full px-4 py-1 text-sm bg-blue-600 text-white shadow"
  }
  return (
    <button onClick={() => setFilter(value)} className={className}>
      {label}
    </button>
  )
}

export default StudentView

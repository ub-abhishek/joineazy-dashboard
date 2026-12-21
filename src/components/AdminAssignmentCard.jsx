import ProgressBar from "./ProgressBar"
import { formatDate } from "../utils/dates"

// One assignment, as its professor sees it: details, progress, each student's status.
function AdminAssignmentCard({ assignment, students, onEdit, onDelete }) {
  // Students this assignment was given to (full objects, so we can show names)
  const assignedStudents = students.filter((student) =>
    assignment.assignedTo.includes(student.id)
  )

  // Count only submissions from students who are still assigned
  let submittedCount = 0
  for (const student of assignedStudents) {
    if (assignment.submittedBy.includes(student.id)) {
      submittedCount = submittedCount + 1
    }
  }

  return (
    <div className="rounded-lg bg-white p-5 shadow">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-semibold text-slate-800">{assignment.title}</h3>
          <p className="text-sm text-slate-500">Due: {formatDate(assignment.dueDate)}</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(assignment)}
            className="rounded border border-slate-300 px-3 py-1 text-sm text-slate-700 hover:bg-slate-100"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(assignment)}
            className="rounded bg-red-500 px-3 py-1 text-sm text-white hover:bg-red-600"
          >
            Delete
          </button>
        </div>
      </div>

      {assignment.description !== "" && <p className="mt-2 text-slate-600">{assignment.description}</p>}

      <a
        href={assignment.driveLink}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 inline-block text-sm text-blue-600 underline"
      >
        Drive link
      </a>

      <div className="mt-4">
        <ProgressBar done={submittedCount} total={assignedStudents.length} label="Class completion" />
      </div>

      <ul className="mt-4 divide-y divide-slate-100">
        {assignedStudents.map((student) => (
          <li key={student.id} className="flex items-center justify-between py-2">
            <span className="text-slate-700">{student.name}</span>
            {assignment.submittedBy.includes(student.id) ? (
              <span className="rounded-full bg-green-100 px-3 py-1 text-xs text-green-700">Submitted</span>
            ) : (
              <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs text-yellow-800">Not submitted</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default AdminAssignmentCard

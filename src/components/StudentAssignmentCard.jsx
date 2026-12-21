import { useState } from "react"
import ConfirmDialog from "./ConfirmDialog"
import { formatDate, isOverdue } from "../utils/dates"

// One assignment, as a student sees it.
function StudentAssignmentCard({ assignment, isSubmitted, onSubmit }) {
  const [showConfirm, setShowConfirm] = useState(false) // is the pop-up open?

  const overdue = !isSubmitted && isOverdue(assignment.dueDate)

  // Step 2: the student confirmed in the pop-up
  function handleConfirm() {
    onSubmit(assignment.id)
    setShowConfirm(false)
  }

  return (
    <div className="rounded-lg bg-white p-5 shadow">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h3 className="text-lg font-semibold text-slate-800">{assignment.title}</h3>
        {isSubmitted ? (
          <span className="rounded-full bg-green-100 px-3 py-1 text-sm text-green-700">Submitted</span>
        ) : (
          <span className="rounded-full bg-yellow-100 px-3 py-1 text-sm text-yellow-800">Not submitted</span>
        )}
      </div>

      <p className="mt-2 text-slate-600">{assignment.description}</p>

      <p className={overdue ? "mt-3 text-sm font-medium text-red-600" : "mt-3 text-sm text-slate-500"}>
        Due: {formatDate(assignment.dueDate)}
        {overdue && " (overdue)"}
      </p>

      <div className="mt-4 flex flex-wrap gap-3">
        <a
          href={assignment.driveLink}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded border border-blue-600 px-4 py-2 text-sm text-blue-600 hover:bg-blue-50"
        >
          Open Drive link
        </a>

        {!isSubmitted && (
          <button
            onClick={() => setShowConfirm(true)}
            className="rounded bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
          >
            Yes, I have submitted
          </button>
        )}
      </div>

      {showConfirm && (
        <ConfirmDialog
          title="Are you sure?"
          message={"Confirm that you have uploaded \"" + assignment.title + "\" to the Drive link. This cannot be undone."}
          confirmLabel="Confirm submission"
          onConfirm={handleConfirm}
          onCancel={() => setShowConfirm(false)}
        />
      )}
    </div>
  )
}

export default StudentAssignmentCard

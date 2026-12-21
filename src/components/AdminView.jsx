import { useState } from "react"
import ProgressBar from "./ProgressBar"
import EmptyState from "./EmptyState"
import ConfirmDialog from "./ConfirmDialog"
import AssignmentForm from "./AssignmentForm"
import AdminAssignmentCard from "./AdminAssignmentCard"

// Everything a professor sees after logging in.
function AdminView({ user, assignments, students, onCreate, onUpdate, onDelete }) {
  const [showForm, setShowForm] = useState(false)       // is the form open?
  const [editing, setEditing] = useState(null)          // assignment being edited, or null
  const [toDelete, setToDelete] = useState(null)        // assignment waiting for delete confirm

  // Admins see only the assignments they created
  const myAssignments = assignments.filter((assignment) => assignment.createdBy === user.id)

  // Overall class progress across all my assignments
  let totalSlots = 0
  let totalSubmitted = 0
  for (const assignment of myAssignments) {
    for (const studentId of assignment.assignedTo) {
      totalSlots = totalSlots + 1
      if (assignment.submittedBy.includes(studentId)) {
        totalSubmitted = totalSubmitted + 1
      }
    }
  }

  function openCreateForm() {
    setEditing(null)
    setShowForm(true)
  }

  function openEditForm(assignment) {
    setEditing(assignment)
    setShowForm(true)
    window.scrollTo({ top: 0, behavior: "smooth" }) // the form is at the top
  }

  function closeForm() {
    setShowForm(false)
    setEditing(null)
  }

  // Called by the form with the values the admin typed
  function handleSave(formValues) {
    if (editing === null) {
      onCreate(formValues)
    } else {
      onUpdate(editing.id, formValues)
    }
    closeForm()
  }

  function handleConfirmDelete() {
    onDelete(toDelete.id)
    setToDelete(null)
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-bold text-slate-800">My Assignments</h2>
        {!showForm && (
          <button
            onClick={openCreateForm}
            className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            + New assignment
          </button>
        )}
      </div>

      <div className="mt-4 rounded-lg bg-white p-5 shadow">
        <ProgressBar done={totalSubmitted} total={totalSlots} label="Overall class progress" />
      </div>

      {showForm && (
        <div className="mt-6">
          {/* key makes React start a fresh form when switching between assignments */}
          <AssignmentForm
            key={editing === null ? "new" : editing.id}
            existing={editing}
            students={students}
            onSave={handleSave}
            onCancel={closeForm}
          />
        </div>
      )}

      <div className="mt-6 flex flex-col gap-4">
        {myAssignments.length === 0 && (
          <EmptyState message="No assignments yet. Use the New assignment button to create one." />
        )}
        {myAssignments.map((assignment) => (
          <AdminAssignmentCard
            key={assignment.id}
            assignment={assignment}
            students={students}
            onEdit={openEditForm}
            onDelete={setToDelete}
          />
        ))}
      </div>

      {toDelete !== null && (
        <ConfirmDialog
          title="Delete assignment?"
          message={"\"" + toDelete.title + "\" will be removed for all students. This cannot be undone."}
          confirmLabel="Delete"
          onConfirm={handleConfirmDelete}
          onCancel={() => setToDelete(null)}
        />
      )}
    </div>
  )
}

export default AdminView

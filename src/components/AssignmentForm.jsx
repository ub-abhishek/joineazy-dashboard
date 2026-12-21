import { useState } from "react"

// Form to create a new assignment, or edit one.
// If "existing" is given we are editing; if it is null we are creating.
function AssignmentForm({ existing, students, onSave, onCancel }) {
  // Starting values: the existing assignment's values, or empty ones
  let startTitle = ""
  let startDescription = ""
  let startDueDate = ""
  let startDriveLink = ""
  let startSelected = []
  if (existing !== null) {
    startTitle = existing.title
    startDescription = existing.description
    startDueDate = existing.dueDate
    startDriveLink = existing.driveLink
    startSelected = existing.assignedTo
  }

  // Controlled inputs: each input's value lives in state
  const [title, setTitle] = useState(startTitle)
  const [description, setDescription] = useState(startDescription)
  const [dueDate, setDueDate] = useState(startDueDate)
  const [driveLink, setDriveLink] = useState(startDriveLink)
  const [selectedIds, setSelectedIds] = useState(startSelected) // chosen student ids
  const [formError, setFormError] = useState("")

  const allSelected = selectedIds.length === students.length

  // Tick or untick one student
  function toggleStudent(studentId) {
    if (selectedIds.includes(studentId)) {
      setSelectedIds(selectedIds.filter((id) => id !== studentId)) // remove
    } else {
      setSelectedIds([...selectedIds, studentId]) // add (copy + new id)
    }
  }

  // Tick or untick "All students"
  function toggleAll() {
    if (allSelected) {
      setSelectedIds([])
    } else {
      setSelectedIds(students.map((student) => student.id))
    }
  }

  function handleSubmit(event) {
    event.preventDefault() // stop the browser from reloading the page

    // Validation: check the inputs before saving
    if (title.trim() === "") {
      setFormError("Please enter a title.")
      return
    }
    if (dueDate === "") {
      setFormError("Please choose a due date.")
      return
    }
    if (!driveLink.startsWith("http")) {
      setFormError("Drive link must start with http:// or https://")
      return
    }
    if (selectedIds.length === 0) {
      setFormError("Choose at least one student.")
      return
    }

    onSave({
      title: title.trim(),
      description: description.trim(),
      dueDate: dueDate,
      driveLink: driveLink.trim(),
      assignedTo: selectedIds,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-lg bg-white p-5 shadow">
      <h3 className="text-lg font-semibold text-slate-800">
        {existing === null ? "New assignment" : "Edit assignment"}
      </h3>

      <label className="mt-4 block text-sm font-medium text-slate-700" htmlFor="title">Title</label>
      <input
        id="title"
        type="text"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        className="mt-1 w-full rounded border border-slate-300 p-2"
      />

      <label className="mt-4 block text-sm font-medium text-slate-700" htmlFor="description">Description</label>
      <textarea
        id="description"
        rows="3"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        className="mt-1 w-full rounded border border-slate-300 p-2"
      />

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-slate-700" htmlFor="dueDate">Due date</label>
          <input
            id="dueDate"
            type="date"
            value={dueDate}
            onChange={(event) => setDueDate(event.target.value)}
            className="mt-1 w-full rounded border border-slate-300 p-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700" htmlFor="driveLink">Drive link</label>
          <input
            id="driveLink"
            type="url"
            placeholder="https://drive.google.com/..."
            value={driveLink}
            onChange={(event) => setDriveLink(event.target.value)}
            className="mt-1 w-full rounded border border-slate-300 p-2"
          />
        </div>
      </div>

      <p className="mt-4 text-sm font-medium text-slate-700">Assign to</p>
      <label className="mt-2 flex items-center gap-2 font-medium text-slate-800">
        <input type="checkbox" checked={allSelected} onChange={toggleAll} />
        All students
      </label>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        {students.map((student) => (
          <label key={student.id} className="flex items-center gap-2 text-slate-700">
            <input
              type="checkbox"
              checked={selectedIds.includes(student.id)}
              onChange={() => toggleStudent(student.id)}
            />
            {student.name}
          </label>
        ))}
      </div>

      {formError !== "" && <p className="mt-4 text-sm text-red-600">{formError}</p>}

      <div className="mt-6 flex justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="rounded border border-slate-300 px-4 py-2 text-slate-700 hover:bg-slate-100"
        >
          Cancel
        </button>
        <button type="submit" className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
          Save
        </button>
      </div>
    </form>
  )
}

export default AssignmentForm

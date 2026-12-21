import { useState, useEffect } from "react"
import users from "./data/users"
import { loadAssignments, saveAssignments } from "./utils/storage"
import LoginPage from "./components/LoginPage"
import Header from "./components/Header"
import StudentView from "./components/StudentView"
import AdminView from "./components/AdminView"

// Only the students, used by the admin form and status lists
const students = users.filter((user) => user.role === "student")

function App() {
  const [currentUser, setCurrentUser] = useState(null) // who is logged in
  const [assignments, setAssignments] = useState([]) // all assignments
  const [isLoading, setIsLoading] = useState(true) // still loading?
  const [error, setError] = useState(null) // error message, or null

  // Runs once after the first draw: load saved user + assignments.
  // The short delay pretends we are calling an API, so the loading state is visible.
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const savedId = localStorage.getItem("currentUserId")
        if (savedId !== null) {
          const savedUser = users.find((user) => user.id === savedId)
          if (savedUser !== undefined) {
            setCurrentUser(savedUser)
          }
        }
        setAssignments(loadAssignments())
      } catch (err) {
        console.error(err)
        setError("Saved data is damaged and could not be loaded.")
      }
      setIsLoading(false)
    }, 500)

    // Cleanup: cancel the timer if the component disappears first
    return () => clearTimeout(timer)
  }, [])

  // Every change to assignments goes through here: update screen + save
  function updateAssignments(newAssignments) {
    setAssignments(newAssignments)
    saveAssignments(newAssignments)
  }

  function handleLogin(user) {
    setCurrentUser(user)
    localStorage.setItem("currentUserId", user.id)
  }

  function handleLogout() {
    setCurrentUser(null)
    localStorage.removeItem("currentUserId")
  }

  // Wipe the broken data and reload the page with fresh seed data
  function handleResetData() {
    localStorage.removeItem("assignments")
    window.location.reload()
  }

  // Student confirmed a submission: add their id to submittedBy
  function handleSubmitAssignment(assignmentId) {
    const newAssignments = assignments.map((assignment) => {
      if (assignment.id !== assignmentId) {
        return assignment // not this one: keep as it is
      }
      if (assignment.submittedBy.includes(currentUser.id)) {
        return assignment // already submitted
      }
      return {
        ...assignment, // copy every field...
        submittedBy: [...assignment.submittedBy, currentUser.id], // ...but with a new list
      }
    })
    updateAssignments(newAssignments)
  }

  // Admin created a new assignment from the form
  function handleCreateAssignment(formValues) {
    const newAssignment = {
      id: "as" + Date.now(), // unique id from the current time
      title: formValues.title,
      description: formValues.description,
      dueDate: formValues.dueDate,
      driveLink: formValues.driveLink,
      createdBy: currentUser.id,
      assignedTo: formValues.assignedTo,
      submittedBy: [],
    }
    updateAssignments([...assignments, newAssignment])
  }

  // Admin edited an assignment
  function handleUpdateAssignment(assignmentId, formValues) {
    const newAssignments = assignments.map((assignment) => {
      if (assignment.id !== assignmentId) {
        return assignment
      }
      // Keep submissions only from students who are still assigned
      const stillSubmitted = assignment.submittedBy.filter((studentId) =>
        formValues.assignedTo.includes(studentId)
      )
      return {
        ...assignment,
        title: formValues.title,
        description: formValues.description,
        dueDate: formValues.dueDate,
        driveLink: formValues.driveLink,
        assignedTo: formValues.assignedTo,
        submittedBy: stillSubmitted,
      }
    })
    updateAssignments(newAssignments)
  }

  // Admin deleted an assignment
  function handleDeleteAssignment(assignmentId) {
    const newAssignments = assignments.filter((assignment) => assignment.id !== assignmentId)
    updateAssignments(newAssignments)
  }

  // ----- What to show -----

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100">
        <div className="flex items-center gap-3 text-slate-600">
          <div className="h-6 w-6 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
          Loading...
        </div>
      </div>
    )
  }

  if (error !== null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
        <div className="max-w-sm rounded-lg bg-white p-6 text-center shadow">
          <p className="text-red-600">{error}</p>
          <button
            onClick={handleResetData}
            className="mt-4 rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            Reset data
          </button>
        </div>
      </div>
    )
  }

  if (currentUser === null) {
    return <LoginPage users={users} onLogin={handleLogin} />
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <Header user={currentUser} onLogout={handleLogout} />
      <main className="mx-auto max-w-4xl px-4 py-6">
        {currentUser.role === "student" ? (
          <StudentView
            user={currentUser}
            assignments={assignments}
            onSubmit={handleSubmitAssignment}
          />
        ) : (
          <AdminView
            user={currentUser}
            assignments={assignments}
            students={students}
            onCreate={handleCreateAssignment}
            onUpdate={handleUpdateAssignment}
            onDelete={handleDeleteAssignment}
          />
        )}
      </main>
    </div>
  )
}

export default App

import { useState, useEffect } from "react"
import users from "./data/users"
import { loadAssignments } from "./utils/storage"

function App() {
  const [currentUser, setCurrentUser] = useState(null)   // who is logged in
  const [assignments, setAssignments] = useState([])     // all assignments
  const [isLoading, setIsLoading] = useState(true)       // still loading?
  const [error, setError] = useState(null)               // error message, or null

  // Runs once after the first draw: load saved user + assignments
  useEffect(() => {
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
      setError("Saved data is damaged and could not be loaded.")
    }
    setIsLoading(false)
  }, [])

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

  if (isLoading) {
    return <div className="min-h-screen bg-slate-100 p-8 text-slate-600">Loading...</div>
  }

  if (error !== null) {
    return (
      <div className="min-h-screen bg-slate-100 p-8">
        <p className="text-red-600">{error}</p>
        <button
          onClick={handleResetData}
          className="mt-4 rounded bg-blue-600 px-4 py-2 text-white"
        >
          Reset data
        </button>
      </div>
    )
  }

  // Nobody logged in → show the login screen
  if (currentUser === null) {
    return (
      <div className="min-h-screen bg-slate-100 p-8">
        <h1 className="text-3xl font-bold text-blue-600">Assignment Dashboard</h1>
        <p className="mt-2 text-slate-600">Choose a user to log in:</p>

        <div className="mt-4 flex flex-col gap-2">
          {users.map((user) => (
            <button
              key={user.id}
              onClick={() => handleLogin(user)}
              className="rounded bg-white p-3 text-left shadow hover:bg-blue-50"
            >
              {user.name} ({user.role})
            </button>
          ))}
        </div>
      </div>
    )
  }

  // Someone is logged in → show a welcome screen
  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <h1 className="text-3xl font-bold text-blue-600">Welcome, {currentUser.name}</h1>
      <p className="mt-2 text-slate-600">You are logged in as {currentUser.role}.</p>
            <p className="mt-2 text-slate-600">There are {assignments.length} assignments in total.</p>
      <button
        onClick={handleLogout}
        className="mt-4 rounded bg-red-500 px-4 py-2 text-white"
      >
        Log out
      </button>
    </div>
  )
}

export default App
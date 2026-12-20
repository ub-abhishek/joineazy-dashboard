import { useState, useEffect } from "react"
import users from "./data/users"

function App() {
  const [currentUser, setCurrentUser] = useState(null)   // who is logged in
  const [isLoading, setIsLoading] = useState(true)       // still checking storage?

  // Runs once after the first draw: was someone logged in before?
  useEffect(() => {
    const savedId = localStorage.getItem("currentUserId")   // e.g. "s3" or null
    if (savedId !== null) {
      const savedUser = users.find((user) => user.id === savedId)
      if (savedUser !== undefined) {
        setCurrentUser(savedUser)
      }
    }
    setIsLoading(false)   // done checking
  }, [])

  function handleLogin(user) {
    setCurrentUser(user)                             // update the screen
    localStorage.setItem("currentUserId", user.id)   // remember it
  }

  function handleLogout() {
    setCurrentUser(null)                       // update the screen
    localStorage.removeItem("currentUserId")   // forget it
  }

  // While checking storage, show a loading message
  if (isLoading) {
    return <div className="min-h-screen bg-slate-100 p-8 text-slate-600">Loading...</div>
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
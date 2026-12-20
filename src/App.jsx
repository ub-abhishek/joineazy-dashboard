import { useState } from "react"
import users from "./data/users"

function App() {
  // State: who is logged in. null = nobody.
  const [currentUser, setCurrentUser] = useState(null)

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
              onClick={() => setCurrentUser(user)}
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
        onClick={() => setCurrentUser(null)}
        className="mt-4 rounded bg-red-500 px-4 py-2 text-white"
      >
        Log out
      </button>
    </div>
  )
}

export default App
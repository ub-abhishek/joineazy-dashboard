import users from "./data/users"   // bring in the array from users.js

function App() {
  return (
    <div className="min-h-screen bg-slate-100 p-8">
      <h1 className="text-3xl font-bold text-blue-600">Assignment Dashboard</h1>
      <p className="mt-2 text-slate-600">We have {users.length} users.</p>
    </div>
  )
}

export default App
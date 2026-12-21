// Mock login: click a user to log in as them. No passwords.
function LoginPage({ users, onLogin }) {
  const admins = users.filter((user) => user.role === "admin")
  const students = users.filter((user) => user.role === "student")

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-3xl font-bold text-blue-600">Assignment Dashboard</h1>
        <p className="mt-2 text-slate-600">Choose a user to log in (demo login, no password).</p>

        <h2 className="mt-8 font-semibold text-slate-800">Professors</h2>
        <div className="mt-2 grid gap-3 sm:grid-cols-2">
          {admins.map((user) => (
            <button
              key={user.id}
              onClick={() => onLogin(user)}
              className="rounded-lg bg-white p-4 text-left shadow hover:bg-blue-50"
            >
              <span className="block font-medium text-slate-800">{user.name}</span>
              <span className="text-sm text-slate-500">Admin</span>
            </button>
          ))}
        </div>

        <h2 className="mt-8 font-semibold text-slate-800">Students</h2>
        <div className="mt-2 grid gap-3 sm:grid-cols-2">
          {students.map((user) => (
            <button
              key={user.id}
              onClick={() => onLogin(user)}
              className="rounded-lg bg-white p-4 text-left shadow hover:bg-blue-50"
            >
              <span className="block font-medium text-slate-800">{user.name}</span>
              <span className="text-sm text-slate-500">Student</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default LoginPage

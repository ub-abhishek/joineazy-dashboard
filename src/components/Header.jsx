// Top bar: app name, who is logged in, and a Log out button.
function Header({ user, onLogout }) {
  let roleLabel = "Student"
  if (user.role === "admin") {
    roleLabel = "Professor"
  }

  return (
    <header className="bg-white shadow">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 px-4 py-4">
        <h1 className="text-xl font-bold text-blue-600">Assignment Dashboard</h1>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm font-medium text-slate-800">{user.name}</p>
            <p className="text-xs text-slate-500">{roleLabel}</p>
          </div>
          <button
            onClick={onLogout}
            className="rounded bg-red-500 px-3 py-2 text-sm text-white hover:bg-red-600"
          >
            Log out
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header

// Shown when a list has nothing in it.
function EmptyState({ message }) {
  return (
    <div className="rounded-lg border-2 border-dashed border-slate-300 bg-white p-8 text-center text-slate-500">
      {message}
    </div>
  )
}

export default EmptyState

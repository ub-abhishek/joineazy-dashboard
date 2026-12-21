// Shows "done of total" as text plus a filled bar.
function ProgressBar({ done, total, label }) {
  let percent = 0
  if (total > 0) {
    percent = Math.round((done / total) * 100)
  }

  return (
    <div>
      <div className="flex justify-between text-sm text-slate-600">
        <span>{label}</span>
        <span>
          {done} of {total} ({percent}%)
        </span>
      </div>
      <div className="mt-1 h-3 w-full rounded-full bg-slate-200">
        <div
          className="h-3 rounded-full bg-green-500"
          style={{ width: percent + "%" }}
        ></div>
      </div>
    </div>
  )
}

export default ProgressBar

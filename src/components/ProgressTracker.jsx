export default function ProgressTracker({ completedCount, totalCount }) {
  const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="mt-4 rounded-md border border-line bg-ink/45 p-3">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-focus">Progress</p>
        <p className="text-sm font-semibold text-white">{percent}%</p>
      </div>
      <p className="mt-2 text-sm text-mist">
        {completedCount} / {totalCount} videos completed
      </p>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-panel">
        <div
          className="h-full rounded-full bg-focus transition-all"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

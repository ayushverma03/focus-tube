export default function CompleteButton({ isCompleted, onMarkCompleted, disabled }) {
  return (
    <button
      type="button"
      onClick={onMarkCompleted}
      disabled={disabled || isCompleted}
      className={`h-11 rounded-md px-5 text-sm font-semibold transition ${
        isCompleted
          ? 'border border-focus/50 bg-focus/10 text-focus'
          : 'bg-focus text-ink hover:bg-focus/90'
      } disabled:cursor-not-allowed disabled:opacity-70`}
    >
      {isCompleted ? 'Completed ✓' : 'Mark as Completed'}
    </button>
  );
}

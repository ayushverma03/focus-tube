export default function Notes({ value, onChange, disabled }) {
  return (
    <section className="rounded-md border border-line bg-panel/80 p-4">
      <label
        htmlFor="video-notes"
        className="text-sm font-semibold uppercase tracking-[0.16em] text-white"
      >
        Notes
      </label>
      <textarea
        id="video-notes"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={disabled}
        placeholder="What did you learn from this video?"
        className="mt-3 min-h-32 w-full resize-y rounded-md border border-line bg-ink/80 px-4 py-3 text-sm leading-6 text-white outline-none transition placeholder:text-mist/70 focus:border-focus focus:ring-2 focus:ring-focus/20 disabled:cursor-not-allowed disabled:opacity-60"
      />
    </section>
  );
}

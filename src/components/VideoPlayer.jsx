export default function VideoPlayer({
  video,
  canGoPrevious,
  canGoNext,
  onPrevious,
  onNext,
  progressLabel,
}) {
  if (!video) {
    return (
      <section className="flex aspect-video items-center justify-center rounded-md border border-dashed border-line bg-panel/50 text-center text-mist">
        <p className="max-w-md px-6 text-sm">
          Load a playlist to begin a clean, focused study session.
        </p>
      </section>
    );
  }

  const embedUrl = `https://www.youtube.com/embed/${video.videoId}?rel=0&modestbranding=1&playsinline=1&iv_load_policy=3&color=white`;

  return (
    <section className="space-y-4">
      <div className="overflow-hidden rounded-md border border-line bg-black shadow-glow">
        <iframe
          title={video.title}
          src={embedUrl}
          className="aspect-video w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="eager"
        />
      </div>

      <div className="flex flex-col gap-3 rounded-md border border-line bg-panel/80 p-4 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-focus">
            {progressLabel}
          </p>
          <h1 className="mt-1 line-clamp-2 text-lg font-semibold text-white">{video.title}</h1>
          <p className="mt-1 text-sm text-mist">{video.channelTitle}</p>
        </div>

        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={onPrevious}
            disabled={!canGoPrevious}
            className="rounded-md border border-line px-4 py-2 text-sm font-medium text-white transition hover:border-focus hover:text-focus disabled:cursor-not-allowed disabled:opacity-40"
          >
            Previous
          </button>
          <button
            type="button"
            onClick={onNext}
            disabled={!canGoNext}
            className="rounded-md border border-line px-4 py-2 text-sm font-medium text-white transition hover:border-focus hover:text-focus disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}

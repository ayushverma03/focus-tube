export default function VideoCard({ video, index, isActive, onSelect }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`group flex w-full gap-3 rounded-md border p-2 text-left transition ${
        isActive
          ? 'border-focus bg-focus/10 shadow-[inset_3px_0_0_#42d3a5]'
          : 'border-transparent bg-transparent hover:border-line hover:bg-white/5'
      }`}
    >
      <div className="relative h-14 w-24 shrink-0 overflow-hidden rounded bg-ink">
        {video.thumbnail ? (
          <img
            src={video.thumbnail}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition group-hover:scale-105"
          />
        ) : null}
        <span className="absolute left-1 top-1 rounded bg-black/80 px-1.5 py-0.5 text-[0.65rem] font-semibold text-white">
          {index + 1}
        </span>
      </div>

      <div className="min-w-0 flex-1">
        <h3 className={`line-clamp-2 text-sm font-medium ${isActive ? 'text-white' : 'text-slate-200'}`}>
          {video.title}
        </h3>
        <p className="mt-1 truncate text-xs text-mist">{video.channelTitle}</p>
      </div>
    </button>
  );
}

import VideoCard from './VideoCard.jsx';
import ProgressTracker from './ProgressTracker.jsx';

export default function PlaylistSidebar({
  videos,
  selectedIndex,
  completedVideos,
  completedCount,
  onSelect,
  onToggleCompleted,
}) {
  return (
    <aside className="flex max-h-[calc(100vh-12rem)] min-h-[20rem] flex-col rounded-md border border-line bg-panel/80">
      <div className="border-b border-line p-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-white">
            Playlist
          </h2>
          <span className="rounded-full border border-line px-2.5 py-1 text-xs text-mist">
            {videos.length} videos
          </span>
        </div>
        <ProgressTracker completedCount={completedCount} totalCount={videos.length} />
      </div>

      <div className="flex-1 space-y-1 overflow-y-auto p-2">
        {videos.length > 0 ? (
          videos.map((video, index) => (
            <VideoCard
              key={`${video.videoId}-${video.position}`}
              video={video}
              index={index}
              isActive={index === selectedIndex}
              isCompleted={Boolean(completedVideos[video.videoId])}
              onSelect={() => onSelect(index)}
              onToggleCompleted={() => onToggleCompleted(video.videoId)}
            />
          ))
        ) : (
          <div className="flex h-full items-center justify-center px-6 text-center text-sm text-mist">
            No videos loaded yet.
          </div>
        )}
      </div>
    </aside>
  );
}

import { useEffect, useMemo, useState } from 'react';
import Loader from './components/Loader.jsx';
import PlaylistInput from './components/PlaylistInput.jsx';
import PlaylistSidebar from './components/PlaylistSidebar.jsx';
import VideoPlayer from './components/VideoPlayer.jsx';
import { fetchPlaylistVideos } from './services/youtubeService';

const LAST_PLAYLIST_KEY = 'focus-playlist:last-playlist-id';

export default function App() {
  const [videos, setVideos] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [playlistId, setPlaylistId] = useState(() => localStorage.getItem(LAST_PLAYLIST_KEY) || '');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const selectedVideo = videos[selectedIndex];
  const progressLabel = useMemo(() => {
    if (!videos.length) {
      return '0 / 0';
    }

    return `${selectedIndex + 1} / ${videos.length}`;
  }, [selectedIndex, videos.length]);

  async function loadPlaylist(nextPlaylistId) {
    setIsLoading(true);
    setError('');

    try {
      const nextVideos = await fetchPlaylistVideos(nextPlaylistId);

      if (nextVideos.length === 0) {
        throw new Error('This playlist has no public videos available.');
      }

      setVideos(nextVideos);
      setSelectedIndex(0);
      setPlaylistId(nextPlaylistId);
      localStorage.setItem(LAST_PLAYLIST_KEY, nextPlaylistId);
    } catch (loadError) {
      setVideos([]);
      setSelectedIndex(0);
      setError(loadError.message);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    if (playlistId) {
      loadPlaylist(playlistId);
    }
    // The initial localStorage value should be loaded once on app start.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function selectPreviousVideo() {
    setSelectedIndex((index) => Math.max(index - 1, 0));
  }

  function selectNextVideo() {
    setSelectedIndex((index) => Math.min(index + 1, videos.length - 1));
  }

  return (
    <main className="min-h-screen px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-5">
        <header className="flex flex-col gap-4 rounded-md border border-line bg-panel/70 p-4 backdrop-blur md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-focus">
              Distraction-free study
            </p>
            <h1 className="mt-1 text-2xl font-semibold text-white">Focus Playlist</h1>
          </div>
          <div className="w-full md:max-w-2xl">
            <PlaylistInput initialValue={playlistId} isLoading={isLoading} onSubmit={loadPlaylist} />
          </div>
        </header>

        {isLoading ? <Loader /> : null}

        {error ? (
          <div className="rounded-md border border-amber/50 bg-amber/10 px-4 py-3 text-sm text-amber">
            {error}
          </div>
        ) : null}

        <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(20rem,28%)]">
          <VideoPlayer
            video={selectedVideo}
            canGoPrevious={selectedIndex > 0}
            canGoNext={selectedIndex < videos.length - 1}
            onPrevious={selectPreviousVideo}
            onNext={selectNextVideo}
            progressLabel={progressLabel}
          />
          <PlaylistSidebar
            videos={videos}
            selectedIndex={selectedIndex}
            onSelect={setSelectedIndex}
          />
        </div>
      </div>
    </main>
  );
}

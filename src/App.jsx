import { useEffect, useMemo, useState } from 'react';
import CompleteButton from './components/CompleteButton.jsx';
import Loader from './components/Loader.jsx';
import Notes from './components/Notes.jsx';
import PlaylistInput from './components/PlaylistInput.jsx';
import PlaylistSidebar from './components/PlaylistSidebar.jsx';
import VideoPlayer from './components/VideoPlayer.jsx';
import { fetchPlaylistVideos } from './services/youtubeService';

const STUDY_STATE_KEY = 'focus-playlist:study-state';
const LAST_PLAYLIST_KEY = 'focus-playlist:last-playlist-id';

const DEFAULT_STUDY_STATE = {
  playlistId: '',
  currentVideoId: '',
  completedVideos: {},
  notes: {},
};

function readSavedStudyState() {
  try {
    const savedState = localStorage.getItem(STUDY_STATE_KEY);

    if (savedState) {
      const parsedState = JSON.parse(savedState);

      return {
        playlistId: parsedState?.playlistId || '',
        currentVideoId: parsedState?.currentVideoId || '',
        completedVideos: parsedState?.completedVideos || {},
        notes: parsedState?.notes || {},
      };
    }
  } catch {
    // Invalid saved state should not prevent the app from opening.
  }

  return {
    ...DEFAULT_STUDY_STATE,
    playlistId: localStorage.getItem(LAST_PLAYLIST_KEY) || '',
  };
}

export default function App() {
  const [videos, setVideos] = useState([]);
  const [studyState, setStudyState] = useState(readSavedStudyState);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const { playlistId, currentVideoId, completedVideos, notes } = studyState;

  const selectedIndex = useMemo(() => {
    if (!videos.length) {
      return 0;
    }

    const videoIndex = videos.findIndex((video) => video.videoId === currentVideoId);
    return videoIndex >= 0 ? videoIndex : 0;
  }, [currentVideoId, videos]);

  const selectedVideo = videos[selectedIndex];
  const selectedVideoId = selectedVideo?.videoId || '';
  const isSelectedVideoCompleted = Boolean(selectedVideoId && completedVideos[selectedVideoId]);
  const selectedVideoNotes = selectedVideoId ? notes[selectedVideoId] || '' : '';

  const completedCount = useMemo(
    () => videos.filter((video) => completedVideos[video.videoId]).length,
    [completedVideos, videos],
  );

  const progressLabel = useMemo(() => {
    if (!videos.length) {
      return '0 / 0';
    }

    return `${selectedIndex + 1} / ${videos.length}`;
  }, [selectedIndex, videos.length]);

  useEffect(() => {
    localStorage.setItem(STUDY_STATE_KEY, JSON.stringify(studyState));

    if (studyState.playlistId) {
      localStorage.setItem(LAST_PLAYLIST_KEY, studyState.playlistId);
    }
  }, [studyState]);

  async function loadPlaylist(nextPlaylistId) {
    setIsLoading(true);
    setError('');

    try {
      const nextVideos = await fetchPlaylistVideos(nextPlaylistId);

      if (nextVideos.length === 0) {
        throw new Error('This playlist has no public videos available.');
      }

      setVideos(nextVideos);
      setStudyState((previousState) => {
        const isSamePlaylist = previousState.playlistId === nextPlaylistId;
        const savedVideoExists = nextVideos.some(
          (video) => video.videoId === previousState.currentVideoId,
        );

        return {
          playlistId: nextPlaylistId,
          currentVideoId:
            isSamePlaylist && savedVideoExists
              ? previousState.currentVideoId
              : nextVideos[0].videoId,
          completedVideos: isSamePlaylist ? previousState.completedVideos : {},
          notes: isSamePlaylist ? previousState.notes : {},
        };
      });
    } catch (loadError) {
      setVideos([]);
      setError(loadError.message);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    if (playlistId) {
      loadPlaylist(playlistId);
    }
    // The persisted playlist should be loaded once on app start.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function selectVideoByIndex(index) {
    const nextVideo = videos[index];

    if (!nextVideo) {
      return;
    }

    setStudyState((previousState) => ({
      ...previousState,
      currentVideoId: nextVideo.videoId,
    }));
  }

  function selectPreviousVideo() {
    selectVideoByIndex(Math.max(selectedIndex - 1, 0));
  }

  function selectNextVideo() {
    selectVideoByIndex(Math.min(selectedIndex + 1, videos.length - 1));
  }

  function toggleVideoCompleted(videoId) {
    setStudyState((previousState) => {
      const nextCompletedVideos = { ...previousState.completedVideos };

      if (nextCompletedVideos[videoId]) {
        delete nextCompletedVideos[videoId];
      } else {
        nextCompletedVideos[videoId] = true;
      }

      return {
        ...previousState,
        completedVideos: nextCompletedVideos,
      };
    });
  }

  function markSelectedVideoCompleted() {
    if (!selectedVideoId) {
      return;
    }

    setStudyState((previousState) => ({
      ...previousState,
      completedVideos: {
        ...previousState.completedVideos,
        [selectedVideoId]: true,
      },
    }));
  }

  function updateSelectedVideoNotes(nextNotes) {
    if (!selectedVideoId) {
      return;
    }

    setStudyState((previousState) => ({
      ...previousState,
      notes: {
        ...previousState.notes,
        [selectedVideoId]: nextNotes,
      },
    }));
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
          <div className="space-y-4">
            <VideoPlayer
              video={selectedVideo}
              canGoPrevious={selectedIndex > 0}
              canGoNext={selectedIndex < videos.length - 1}
              onPrevious={selectPreviousVideo}
              onNext={selectNextVideo}
              progressLabel={progressLabel}
            />

            <div className="flex flex-col gap-3 rounded-md border border-line bg-panel/80 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-focus">
                  Video status
                </p>
                <p className="mt-1 text-sm text-mist">
                  {selectedVideo ? selectedVideo.title : 'Load a playlist to track your progress.'}
                </p>
              </div>
              <CompleteButton
                isCompleted={isSelectedVideoCompleted}
                onMarkCompleted={markSelectedVideoCompleted}
                disabled={!selectedVideo}
              />
            </div>

            <Notes
              value={selectedVideoNotes}
              onChange={updateSelectedVideoNotes}
              disabled={!selectedVideo}
            />
          </div>

          <PlaylistSidebar
            videos={videos}
            selectedIndex={selectedIndex}
            completedVideos={completedVideos}
            completedCount={completedCount}
            onSelect={selectVideoByIndex}
            onToggleCompleted={toggleVideoCompleted}
          />
        </div>
      </div>
    </main>
  );
}

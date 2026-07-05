const YOUTUBE_API_BASE_URL = 'https://www.googleapis.com/youtube/v3/playlistItems';
const MAX_RESULTS = 50;

function getApiKey() {
  return import.meta.env.VITE_YOUTUBE_API_KEY;
}

function normalizePlaylistItem(item) {
  const snippet = item.snippet;
  const resourceId = snippet?.resourceId;

  return {
    id: item.id,
    videoId: resourceId?.videoId,
    title: snippet?.title || 'Untitled video',
    thumbnail:
      snippet?.thumbnails?.medium?.url ||
      snippet?.thumbnails?.default?.url ||
      snippet?.thumbnails?.high?.url ||
      '',
    channelTitle: snippet?.videoOwnerChannelTitle || snippet?.channelTitle || 'YouTube',
    position: typeof snippet?.position === 'number' ? snippet.position : 0,
  };
}

async function fetchPlaylistPage(playlistId, pageToken) {
  const apiKey = getApiKey();

  if (!apiKey) {
    throw new Error('Missing YouTube API key. Add VITE_YOUTUBE_API_KEY to your .env file.');
  }

  const params = new URLSearchParams({
    part: 'snippet',
    maxResults: String(MAX_RESULTS),
    playlistId,
    key: apiKey,
  });

  if (pageToken) {
    params.set('pageToken', pageToken);
  }

  const response = await fetch(`${YOUTUBE_API_BASE_URL}?${params.toString()}`);
  const data = await response.json();

  if (!response.ok) {
    const message =
      data?.error?.message || 'YouTube could not load this playlist. Please try again.';
    throw new Error(message);
  }

  return data;
}

export async function fetchPlaylistVideos(playlistId) {
  let pageToken = '';
  const videos = [];

  do {
    const data = await fetchPlaylistPage(playlistId, pageToken);
    const pageVideos = (data.items || [])
      .map(normalizePlaylistItem)
      .filter((video) => video.videoId && video.title !== 'Deleted video');

    videos.push(...pageVideos);
    pageToken = data.nextPageToken || '';
  } while (pageToken);

  return videos.sort((a, b) => a.position - b.position);
}

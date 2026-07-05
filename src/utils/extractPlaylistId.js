const PLAYLIST_ID_PATTERN = /^[A-Za-z0-9_-]{13,80}$/;

export function extractPlaylistId(input) {
  const value = input.trim();

  if (!value) {
    return '';
  }

  try {
    const url = new URL(value);
    const listParam = url.searchParams.get('list');

    if (listParam && PLAYLIST_ID_PATTERN.test(listParam)) {
      return listParam;
    }
  } catch {
    // Raw playlist IDs are handled below.
  }

  return PLAYLIST_ID_PATTERN.test(value) ? value : '';
}

export function isValidPlaylistInput(input) {
  return Boolean(extractPlaylistId(input));
}

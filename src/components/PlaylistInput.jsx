import { useState } from 'react';
import { extractPlaylistId } from '../utils/extractPlaylistId';

export default function PlaylistInput({ initialValue = '', isLoading, onSubmit }) {
  const [value, setValue] = useState(initialValue);
  const [validationError, setValidationError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const playlistId = extractPlaylistId(value);

    if (!playlistId) {
      setValidationError('Paste a valid YouTube playlist URL or playlist ID.');
      return;
    }

    setValidationError('');
    onSubmit(playlistId, value.trim());
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
      <div className="min-w-0 flex-1">
        <label htmlFor="playlist-input" className="sr-only">
          YouTube playlist URL or ID
        </label>
        <input
          id="playlist-input"
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            if (validationError) {
              setValidationError('');
            }
          }}
          placeholder="Paste playlist URL or ID"
          className="h-12 w-full rounded-md border border-line bg-ink/80 px-4 text-sm text-white outline-none transition focus:border-focus focus:ring-2 focus:ring-focus/20"
          disabled={isLoading}
        />
        {validationError ? (
          <p className="mt-2 text-sm text-amber">{validationError}</p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="h-12 rounded-md bg-focus px-5 text-sm font-semibold text-ink transition hover:bg-focus/90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isLoading ? 'Loading...' : 'Load playlist'}
      </button>
    </form>
  );
}

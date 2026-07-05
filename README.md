# Focus Playlist

A minimal, distraction-free YouTube playlist learning app built with React, Vite, Tailwind CSS, the YouTube Data API v3, and YouTube iframe embeds.

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create an environment file:

   ```bash
   copy .env.example .env
   ```

3. Add your YouTube Data API v3 key to `.env`:

   ```bash
   VITE_YOUTUBE_API_KEY=your_api_key_here
   ```

4. Start the app:

   ```bash
   npm run dev
   ```

## Notes

- The app calls the `playlistItems` endpoint directly from the browser, so keep API key restrictions enabled in Google Cloud.
- Full playlist URLs and raw playlist IDs are both supported.
- The last successfully opened playlist is remembered in `localStorage`.

# Instagram Content Automation Platform

A full-stack web application for automating Instagram content management. Download, edit, schedule, and upload Instagram reels with intelligent caption management and hashtag packs.

## Features

- **Dashboard** - Track statistics on downloaded, edited, and uploaded videos
- **Profiles Management** - Add Instagram profile URLs and fetch reels
- **Content Queue** - View fetched reels with thumbnails and status tracking
- **Smart Editor** - Edit captions with templates, apply hashtag packs, and schedule uploads
- **Caption Templates** - Use variables like `{day}`, `{vibe}`, `{dogesh_quote}` in captions
- **Hashtag Packs** - Create and manage reusable hashtag collections (Viral Pack, Emotion Pack, etc.)
- **Settings** - Store API credentials for Instagram, Cloudinary, and RapidAPI
- **Dark Theme** - Modern dark interface with orange/amber accents

## Tech Stack

**Frontend:**
- React 18
- Vite
- Tailwind CSS
- React Router

**Backend:**
- Node.js + Express
- SQLite3 (local database)
- CORS enabled

## Project Structure

```
├── src/                    # Frontend React app
│   ├── components/         # Reusable components
│   ├── pages/              # Page components
│   ├── App.jsx
│   └── main.jsx
├── backend/
│   ├── server.js           # Express server
│   ├── database.js         # SQLite setup
│   └── package.json
├── index.html              # Entry point
├── package.json            # Root dependencies
├── tailwind.config.js
├── vite.config.js
└── postcss.config.js
```

## Database Schema

### target_profiles
- `id` - Primary key
- `url` - Instagram profile URL
- `username` - Profile username
- `added_at` - Timestamp

### reels_queue
- `id` - Primary key
- `profile_id` - Foreign key to target_profiles
- `reel_url` - URL to the reel
- `thumbnail` - Thumbnail image URL
- `caption` - Edited caption text
- `hashtags` - Space-separated hashtags
- `status` - pending|edited|scheduled|uploaded
- `scheduled_time` - Upload schedule time
- `created_at` - Timestamp

### hashtag_packs
- `id` - Primary key
- `name` - Pack name (e.g., "Viral Pack")
- `tags` - JSON array of hashtags
- `created_at` - Timestamp

### settings
- `id` - Primary key
- `key` - Setting key
- `value` - Setting value

## API Routes

### Stats
- `GET /api/stats` - Get statistics

### Profiles
- `GET /api/profiles` - List all profiles
- `POST /api/profiles` - Add new profile
- `DELETE /api/profiles/:id` - Delete profile
- `POST /api/fetch-reels` - Fetch reels from profiles

### Reels
- `GET /api/reels` - List all reels
- `GET /api/reels/:id` - Get reel details
- `PATCH /api/reels/:id` - Update reel
- `DELETE /api/reels/:id` - Delete reel

### Hashtag Packs
- `GET /api/hashtag-packs` - List all packs
- `POST /api/hashtag-packs` - Create new pack
- `DELETE /api/hashtag-packs/:id` - Delete pack

### Settings
- `GET /api/settings` - Get all settings
- `POST /api/settings` - Save settings

## Caption Variables

- `{day}` - Current day of the week
- `{vibe}` - Placeholder for vibe text
- `{dogesh_quote}` - "Such amaze. Many wow."

## Getting Started

1. Install dependencies
2. Configure environment variables (optional, defaults work)
3. Start the backend: `npm run dev:backend`
4. Start the frontend: `npm run dev:frontend`
5. Open http://localhost:5173

## Files Generated

- `/workspace/package.json` - Root dependencies
- `/workspace/vite.config.js` - Vite configuration
- `/workspace/tailwind.config.js` - Tailwind CSS setup
- `/workspace/index.html` - HTML entry point
- `/workspace/src/main.jsx` - React entry point
- `/workspace/src/App.jsx` - Main app component
- `/workspace/src/components/` - Reusable components
- `/workspace/src/pages/` - Page components
- `/workspace/backend/server.js` - Express server
- `/workspace/backend/database.js` - SQLite setup
- `/workspace/backend/package.json` - Backend dependencies

## Status Workflow

1. **Pending** - Initial state when reels are fetched
2. **Edited** - After caption and hashtags are added
3. **Scheduled** - When upload time is set
4. **Uploaded** - When content is successfully posted
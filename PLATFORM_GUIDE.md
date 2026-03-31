# Instagram Content Automation Platform - Developer Guide

## Overview

This is a full-stack Instagram content automation platform built with React, Express, and SQLite. It allows users to manage Instagram profiles, fetch reels, edit captions with smart templates, apply hashtag packs, and schedule uploads.

## Project Architecture

### Frontend (React + Vite)
- **Port:** 5173 (local dev)
- **Framework:** React 18 with Vite bundler
- **Styling:** Tailwind CSS with dark theme
- **Icons:** Lucide React
- **Routing:** React Router v6

### Backend (Express + SQLite)
- **Port:** 3000
- **Framework:** Express.js
- **Database:** SQLite3 (local file: `/workspace/backend/database.db`)
- **Module System:** ES6 modules

## Key Features

### 1. Dashboard
- Real-time statistics showing:
  - Videos Downloaded (from pending queue)
  - Content Edited (updated status)
  - Videos Uploaded (completion status)
- Quick access links to other sections
- Activity overview with progress visualization

### 2. Profiles Management
- Add Instagram profile URLs to database
- Auto-extract username from URL
- Bulk select profiles
- Fetch reels button triggers API to pull content
- View all profiles with add date
- Delete profiles with cascade delete of associated reels

### 3. Content Queue
- Grid view of all fetched reels with thumbnails
- Status indicators: pending, edited, scheduled, uploaded
- Filter by status
- Quick actions:
  - Edit reel (navigate to editor)
  - Mark as edited/uploaded
  - Delete reel
- Shows caption preview and scheduled time if available

### 4. Smart Editor
- Split view with live preview
- **Caption Editor:**
  - Free text input
  - Quick variable insertion: `{day}`, `{vibe}`, `{dogesh_quote}`
  - Variables auto-expand in preview
- **Hashtag Management:**
  - Select predefined hashtag packs
  - Add custom hashtags
  - Visual tag display with remove buttons
- **Scheduling:**
  - Date/time picker for upload scheduling
  - Auto-updates reel status to "scheduled" when time is set
- **Save & Queue:** Submits to backend

### 5. Hashtag Packs Manager
- Create named packs (e.g., "Viral Pack", "Emotion Pack", "Desi Pack")
- Add comma-separated hashtags
- Edit existing packs
- Delete packs
- Visual hashtag chips display
- Each pack stored in database with JSON array of tags

### 6. Settings Page
- **API Credentials Tab:**
  - Instagram Graph API Token (password field)
  - Cloudinary API Key
  - Cloudinary API Secret (password field)
  - RapidAPI Key (password field)
  - Save credentials to database
- **Hashtag Packs Tab:**
  - Full management of hashtag packs
  - Create new packs with form
  - View all existing packs
  - Edit/delete packs inline

## Database Schema

### target_profiles
```sql
CREATE TABLE target_profiles (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  url TEXT NOT NULL UNIQUE,
  username TEXT NOT NULL,
  added_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

### reels_queue
```sql
CREATE TABLE reels_queue (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_id INTEGER NOT NULL,
  reel_url TEXT NOT NULL,
  thumbnail TEXT,
  caption TEXT,
  hashtags TEXT,
  status TEXT DEFAULT 'pending',
  scheduled_time DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (profile_id) REFERENCES target_profiles(id) ON DELETE CASCADE
)
```

### hashtag_packs
```sql
CREATE TABLE hashtag_packs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  tags TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
```
Note: `tags` stores JSON array as string: `["#viral", "#instagood"]`

### settings
```sql
CREATE TABLE settings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  key TEXT UNIQUE NOT NULL,
  value TEXT NOT NULL
)
```

## API Routes

### Stats
```
GET /api/stats
Returns: { downloaded, edited, uploaded }
```

### Profiles
```
GET /api/profiles
POST /api/profiles { url }
DELETE /api/profiles/:id
POST /api/fetch-reels { profileIds: [1, 2, 3] }
```

### Reels
```
GET /api/reels
GET /api/reels/:id
PATCH /api/reels/:id { caption, hashtags, status, scheduled_time }
DELETE /api/reels/:id
```

### Hashtag Packs
```
GET /api/hashtag-packs
POST /api/hashtag-packs { name, tags: ["#viral", "#instagood"] }
DELETE /api/hashtag-packs/:id
```

### Settings
```
GET /api/settings
POST /api/settings { instagram_token, cloudinary_key, cloudinary_secret, rapidapi_key }
```

## UI Components

### Reusable Components
- **Button.jsx** - Variants: primary, secondary, danger, success
- **Card.jsx** - Basic card container with gray-900 background
- **StatCard.jsx** - Stats display with icon and value
- **Navbar.jsx** - Top navigation (not currently used, replaced by Sidebar)
- **Sidebar.jsx** - Primary navigation with mobile responsiveness

## Caption Variables

Available for insertion in caption editor:

| Variable | Expanded Value |
|----------|----------------|
| `{day}` | Current day of week (e.g., "Monday") |
| `{vibe}` | Placeholder "vibing" |
| `{dogesh_quote}` | "Such amaze. Many wow." |

These auto-expand in the preview panel.

## Status Workflow

```
Pending → Edited → Scheduled → Uploaded
  ↓
  └─────────────────────────────────→
```

- **Pending:** Initial state when reels are fetched
- **Edited:** After caption and hashtags are added
- **Scheduled:** When upload time is set
- **Uploaded:** After successful posting

## Color Scheme

- **Primary:** Orange-500/600 (#f97316, #ea580c)
- **Secondary:** Amber-500/600 (#f59e0b, #d97706)
- **Background:** Gray-950/900 (#030712, #111827)
- **Text:** White on dark backgrounds
- **Borders:** Gray-800 (#1f2937)

## Mock Data

The `POST /api/fetch-reels` endpoint currently generates mock reel data:
- Creates 2 reels per profile
- Uses placeholder.com for thumbnails
- Sets status to "pending"

For production, integrate with Instagram Graph API using the stored API token.

## Environment Variables

Optional (defaults work for local dev):
```
VITE_API_URL=http://localhost:3000
```

## File Structure

```
/workspace/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── README.md
├── PLATFORM_GUIDE.md (this file)
├── .env.example
├── .gitignore
│
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css
│   ├── components/
│   │   ├── Sidebar.jsx
│   │   ├── Navbar.jsx
│   │   ├── StatCard.jsx
│   │   ├── Button.jsx
│   │   └── Card.jsx
│   └── pages/
│       ├── Dashboard.jsx
│       ├── Profiles.jsx
│       ├── ContentQueue.jsx
│       ├── Editor.jsx
│       ├── HashtagPacks.jsx
│       └── Settings.jsx
│
└── backend/
    ├── package.json
    ├── server.js
    ├── database.js
    └── database.db (created on first run)
```

## Development Workflow

1. **Backend Database Setup**
   - Automatic on first `server.js` run
   - Creates all tables
   - SQLite file stored at `/workspace/backend/database.db`

2. **Frontend Development**
   - Hot reload enabled via Vite
   - API requests proxy to backend via vite.config.js

3. **Adding New Features**
   - Create DB schema migrations if needed
   - Add API route in `backend/server.js`
   - Create React component in `src/pages/` or `src/components/`
   - Add route in `src/App.jsx`

## Production Considerations

Before deploying:

1. **Replace Mock API:**
   - Implement actual Instagram Graph API integration
   - Replace `/api/fetch-reels` with real API calls
   - Handle rate limiting and authentication

2. **Security:**
   - Environment variables for sensitive credentials
   - API authentication layer
   - Input validation on all endpoints
   - CORS configuration for production domain

3. **Database:**
   - Consider PostgreSQL for multi-user deployments
   - Implement backup strategy
   - Add database migration system

4. **Frontend:**
   - Build optimization: `npm run build`
   - Environment-specific API URLs
   - Error boundary components
   - Loading states and proper error handling

5. **Deployment:**
   - Separate frontend and backend servers
   - Use reverse proxy (nginx) if on same server
   - Environment variable configuration
   - Process manager (PM2) for Node backend

## Troubleshooting

### Database locked error
- SQLite is single-connection in default mode
- Ensure no multiple instances running
- Delete `.db-journal` file if corrupted

### API not responding
- Check backend is running on port 3000
- Verify CORS configuration in backend
- Check API route paths match frontend URLs

### Module import errors
- Ensure `"type": "module"` in package.json
- Check all imports use `.js` extension
- Verify ES6 syntax is correct

## Support

Refer to README.md for quick start guide and deployment instructions.
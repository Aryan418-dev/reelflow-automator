# Quick Start Guide

## Prerequisites
- Node.js 18+ installed
- npm or yarn

## One-Command Start (Recommended)

```bash
# Make script executable
chmod +x start.sh

# Run both frontend and backend
./start.sh
```

Then open: **http://localhost:5173**

## Manual Start (Two Terminals)

### Terminal 1 - Backend
```bash
npm run dev:backend
```
Backend runs on `http://localhost:3000`

### Terminal 2 - Frontend  
```bash
npm run dev:frontend
```
Frontend runs on `http://localhost:5173`

## First Time Setup

The database and tables are automatically created on first backend startup. No manual migration needed.

## What You'll See

### Dashboard
- Real-time statistics
- Quick action buttons
- Activity overview

### Profiles Page
1. Paste Instagram profile URL (e.g., `https://instagram.com/username`)
2. Click "Add Profile"
3. Select profiles and click "Fetch Reels"

### Content Queue
- Shows all fetched reels with thumbnails
- Filter by status: pending, edited, scheduled, uploaded
- Click "Edit" on any reel to open the editor

### Editor
- **Left side:** Live caption preview with automatic variable expansion
- **Right side:** 
  - Caption textarea with variable buttons
  - Hashtag pack selector
  - Add custom hashtags
  - Schedule upload date/time

### Hashtag Packs
- Create reusable hashtag collections
- Name your packs (e.g., "Viral Pack", "Emotion Pack", "Desi Pack")
- Add comma-separated hashtags
- Edit or delete anytime

### Settings
- **API Tab:** Store your credentials (Instagram, Cloudinary, RapidAPI)
- **Hashtag Packs Tab:** Manage all packs

## Caption Variables (Auto-expand)

- `{day}` → Current day of week (e.g., "Monday")
- `{vibe}` → "vibing"
- `{dogesh_quote}` → "Such amaze. Many wow."

Just type in the caption and click the buttons, or type directly. Variables auto-expand in preview!

## Workflow Example

1. **Add Profile** → Profiles page
2. **Fetch Reels** → Content Queue (now shows reels)
3. **Edit Reel** → Editor (add caption, hashtags, schedule)
4. **Save** → Back to Queue (status updates to "scheduled")
5. **View Progress** → Dashboard (stats update)

## Default Mock Data

When you click "Fetch Reels", it creates 2 mock reels per profile with:
- Placeholder thumbnail images
- Status: "pending"

In production, this will pull real reels from Instagram Graph API.

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000 (backend)
lsof -ti:3000 | xargs kill -9

# Kill process on port 5173 (frontend)
lsof -ti:5173 | xargs kill -9
```

### Dependencies Issue
```bash
rm -rf node_modules package-lock.json
npm install
```

### Database Reset
```bash
rm backend/database.db
npm run dev:backend
```
(Database recreates automatically)

### Clear Frontend Cache
```bash
rm -rf dist
npm run build
```

## Project Structure

```
/workspace/
├── src/                          # React frontend
│   ├── App.jsx                  # Main app with routing
│   ├── pages/                   # Page components
│   │   ├── Dashboard.jsx
│   │   ├── Profiles.jsx
│   │   ├── ContentQueue.jsx
│   │   ├── Editor.jsx
│   │   ├── HashtagPacks.jsx
│   │   └── Settings.jsx
│   └── components/              # Reusable components
│       ├── Sidebar.jsx
│       ├── Button.jsx
│       └── Card.jsx
│
└── backend/                     # Express backend
    ├── server.js               # API routes
    ├── database.js             # SQLite setup
    └── database.db             # Created on first run
```

## Available Scripts

```bash
npm run dev              # Run both backend and frontend
npm run dev:backend      # Backend only
npm run dev:frontend     # Frontend only
npm run build           # Production build
npm run preview         # Preview production build
```

## Learn More

- **PLATFORM_GUIDE.md** - Detailed architecture and API docs
- **README.md** - Full feature overview
- **Backend APIs** - Available at http://localhost:3000/api/*

## Next Steps

1. Start the servers: `./start.sh`
2. Open http://localhost:5173
3. Add a profile
4. Fetch reels
5. Edit and schedule content
6. Check dashboard for stats

Enjoy! 🚀
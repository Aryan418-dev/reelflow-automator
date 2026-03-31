# 🚀 Setup Instructions - Instagram Content Automation Platform

## ❌ Why You Don't See Anything Yet

The platform is **BUILT** but the **SERVERS ARE NOT RUNNING**.

You built it, but you need to actually **START** it!

## ✅ How to Fix - START THE SERVERS

### Option 1: Easiest Way (One Command)

Open a terminal in `/workspace` and run:

```bash
chmod +x start.sh
./start.sh
```

This will start BOTH servers automatically. Then go to: **http://localhost:5173**

### Option 2: Two Separate Terminals

**Terminal 1** (Backend):
```bash
npm run dev:backend
```

Wait 2 seconds...

**Terminal 2** (Frontend):
```bash
npm run dev:frontend
```

Then open: **http://localhost:5173**

---

## 🎯 What Should Happen

When you visit `http://localhost:5173`, you should see:

```
┌─────────────────────────────────────────┐
│  [IA] InstAuto         Dashboard        │ ← Sidebar
├─────────────────────────────────────────┤
│                                         │
│  Dashboard                              │
│  Overview of your Instagram platform    │
│                                         │
│  ┌────────────┐ ┌────────────┐ ┌──────────┐
│  │ Downloaded │ │  Edited    │ │ Uploaded │
│  │     0      │ │     0      │ │    0     │
│  └────────────┘ └────────────┘ └──────────┘
│                                         │
│  Getting Started:                       │
│  1. Add Instagram profiles              │
│  2. Fetch reels from accounts           │
│  ...                                    │
└─────────────────────────────────────────┘
```

## 🔧 Commands Available

After servers are running:

- **Dashboard**: http://localhost:5173 (default page)
- **Profiles**: Click "Profiles" in sidebar
- **Content Queue**: Click "Content Queue" in sidebar
- **Hashtag Packs**: Click "Hashtag Packs" in sidebar
- **Settings**: Click "Settings" in sidebar

## 📝 First Time Steps

1. Go to **Profiles** page
2. Paste any Instagram URL like `https://instagram.com/username`
3. Click **"Add Profile"**
4. Check the profile in the list
5. Click **"Fetch Reels"** 
6. Go to **Content Queue** (now shows mock reels)
7. Click **"Edit"** on a reel
8. Add a caption using variables: `{day}`, `{vibe}`, `{dogesh_quote}`
9. Select a hashtag pack or add custom tags
10. Set a scheduled time
11. Click **"Save & Queue"**
12. Go back to **Dashboard** - stats updated!

## 🛠️ Troubleshooting

### ❌ "Port already in use"

Kill existing processes:
```bash
lsof -ti:3000 | xargs kill -9   # Backend
lsof -ti:5173 | xargs kill -9   # Frontend
```

Then restart.

### ❌ "Cannot find module..."

Reinstall dependencies:
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev:frontend
```

### ❌ "API not working"

Make sure backend is running on **port 3000**:
```bash
npm run dev:backend
```

Check the terminal - you should see: `🚀 Backend running on port 3000`

### ❌ "Blank page / No CSS"

Try hard refresh:
- Windows/Linux: `Ctrl + Shift + R`
- Mac: `Cmd + Shift + R`

Or clear cache:
```bash
rm -rf dist
npm run build
```

## 📊 Architecture Check

```
Your Computer
│
├─ Port 3000 (Backend/Express)
│   └─ /api/stats
│   └─ /api/profiles
│   └─ /api/reels
│   └─ /api/hashtag-packs
│   └─ /api/settings
│   └─ database.db (SQLite local file)
│
└─ Port 5173 (Frontend/React)
   └─ Connects to Backend on Port 3000
   └─ http://localhost:5173 ← YOU GO HERE
```

## 🎨 UI Preview

### Dark Theme
- Background: Dark gray/black
- Accents: Orange (#f97316) & Amber (#f59e0b)
- Text: White on dark
- Cards: Gray-900 with borders

### Pages
1. **Dashboard** - Stats cards + getting started guide
2. **Profiles** - Add/manage Instagram profiles
3. **Content Queue** - Grid of reels with status filters
4. **Editor** - Caption + hashtag editing with preview
5. **Hashtag Packs** - Create reusable hashtag collections
6. **Settings** - Store API credentials

## ✨ Features Ready to Use

- ✅ Add Instagram profiles
- ✅ Fetch mock reels (click "Fetch Reels")
- ✅ Edit captions with {variables}
- ✅ Apply hashtag packs
- ✅ Schedule uploads
- ✅ Track stats
- ✅ Manage settings
- ✅ Dark theme UI
- ✅ Mobile responsive

## 🚀 Ready?

```bash
# Copy & paste this:
chmod +x start.sh && ./start.sh
```

Then open: **http://localhost:5173**

---

**The platform is fully built. You just need to RUN IT! 🎯**

Need help? Check **QUICK_START.md** or **PLATFORM_GUIDE.md**
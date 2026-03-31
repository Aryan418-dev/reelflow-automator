# ⚡ Cheatsheet - Instagram Content Automation

## 🚀 RUN THIS NOW

```bash
chmod +x start.sh && ./start.sh
```

Then: **http://localhost:5173**

---

## 🎯 Quick Commands

| Command | What it does |
|---------|------------|
| `npm run dev` | Start frontend + backend |
| `npm run dev:backend` | Start backend only (port 3000) |
| `npm run dev:frontend` | Start frontend only (port 5173) |
| `npm run build` | Build for production |
| `npm run serve` | Build + serve (port 8080) |

---

## 🗺️ Navigation Map

```
Dashboard (Home)
├── Profiles
│   ├── Add URL
│   ├── Fetch Reels → Goes to Queue
│   └── Delete Profile
│
├── Content Queue
│   ├── View Reels (Grid)
│   ├── Filter by Status
│   ├── Click Edit → Opens Editor
│   └── Delete/Upload Status
│
├── Editor (when clicking Edit)
│   ├── Caption Editor
│   ├── Variable Buttons ({day}, {vibe}, {dogesh_quote})
│   ├── Hashtag Pack Selector
│   ├── Add Custom Hashtags
│   ├── Schedule Date/Time
│   └── Save & Queue
│
├── Hashtag Packs
│   ├── Create New Pack
│   ├── View Existing Packs
│   ├── Edit Pack
│   └── Delete Pack
│
└── Settings
    ├── API Credentials
    │   ├── Instagram Token
    │   ├── Cloudinary Key/Secret
    │   └── RapidAPI Key
    └── Manage Hashtag Packs (same as Hashtag Packs page)
```

---

## 📱 Page Features

| Page | What You Do |
|------|------------|
| **Dashboard** | See stats (downloaded, edited, uploaded) + getting started |
| **Profiles** | Add Instagram URLs, fetch reels |
| **Queue** | View all reels, filter by status, edit |
| **Editor** | Write captions, add hashtags, schedule upload |
| **Hashtag Packs** | Create "Viral Pack", "Emotion Pack", etc. |
| **Settings** | Store API keys, manage packs |

---

## 💾 Data Flow

```
Add Profile (Profiles page)
    ↓
Fetch Reels (creates 2 mock reels per profile)
    ↓
View in Queue (Content Queue page)
    ↓
Click Edit (opens Editor)
    ↓
Add Caption + Hashtags + Schedule (Editor page)
    ↓
Click Save & Queue
    ↓
Back to Queue (status updated)
    ↓
View Stats on Dashboard
```

---

## 🎨 Quick UI Info

| Element | Color |
|---------|-------|
| Primary Button | Orange (#f97316) |
| Secondary Button | Gray (dark) |
| Danger Button | Red |
| Success Button | Green |
| Background | Black/Gray-950 |
| Cards | Gray-900 |
| Text | White |
| Borders | Gray-800 |
| Accents | Orange/Amber |

---

## 🔑 Caption Variables

Type these in caption editor (auto-expand in preview):

```
{day}              → Monday, Tuesday, etc.
{vibe}             → vibing
{dogesh_quote}     → Such amaze. Many wow.
```

Example:
```
Happy {day}! {vibe} with this amazing content! {dogesh_quote}
```

Preview shows:
```
Happy Monday! vibing with this amazing content! Such amaze. Many wow.
```

---

## 📊 Status Workflow

```
Pending → Edited → Scheduled → Uploaded
  ↓
  └─────→ (skip Edited/Scheduled)
```

- **Pending:** Initial when fetched
- **Edited:** After adding caption/hashtags
- **Scheduled:** When upload time is set
- **Uploaded:** Final status

---

## 🐛 Quick Fixes

| Problem | Fix |
|---------|-----|
| Port in use | `lsof -ti:3000 \| xargs kill -9` |
| Blank page | Ctrl+Shift+R (refresh) |
| No CSS | Check browser console, hard refresh |
| API errors | Make sure backend running |
| DB locked | `rm backend/database.db` |

---

## 📂 Important Folders

```
/workspace/
├── src/               ← Frontend code
│   ├── pages/        ← 6 page components
│   └── components/   ← 5 reusable components
├── backend/          ← Express API
│   └── database.js   ← SQLite setup
└── dist/             ← Production build (after `npm run build`)
```

---

## 🔗 API Endpoints (If debugging)

```
GET  /api/stats
GET  /api/profiles
POST /api/profiles
DEL  /api/profiles/:id
POST /api/fetch-reels

GET  /api/reels
GET  /api/reels/:id
PATCH /api/reels/:id
DEL  /api/reels/:id

GET  /api/hashtag-packs
POST /api/hashtag-packs
DEL  /api/hashtag-packs/:id

GET  /api/settings
POST /api/settings
```

---

## ✅ Checklist - Is Everything Working?

- [ ] Servers running (`npm run dev`)
- [ ] Frontend loads at localhost:5173
- [ ] Sidebar shows on left
- [ ] Dashboard displays stats
- [ ] Can add profile
- [ ] Can fetch reels
- [ ] Reels appear in queue
- [ ] Can edit reel
- [ ] Can save changes
- [ ] Stats update

---

## 🎓 Next Steps

1. ✅ Run servers
2. ✅ Add profile
3. ✅ Fetch reels
4. ✅ Edit content
5. ✅ Check stats
6. 📝 Replace mock API with real Instagram API
7. 🔐 Add authentication
8. 📦 Deploy to production

---

## 📞 Quick Help

**"Where do I start?"**
→ Run `./start.sh`, open localhost:5173

**"How do I add a profile?"**
→ Profiles page, paste URL, click Add Profile

**"How do I edit a reel?"**
→ Queue page, click Edit button

**"Where are my captions saved?"**
→ Database, in reels_queue table

**"How do I use variables?"**
→ Type `{day}`, `{vibe}`, or `{dogesh_quote}` in caption

**"How do I add hashtags?"**
→ Editor page, select pack or type custom tags

**"Where do I store API keys?"**
→ Settings page, API Credentials tab

---

**Everything is ready. Just RUN IT! 🚀**
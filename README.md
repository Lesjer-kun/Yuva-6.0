<<<<<<< HEAD
# Yuva-6.0
=======
<<<<<<< HEAD
# Yuva-6.0
=======
# 🤟 GodSign — ISL Accessibility Platform (MVP Prototype)

A functional prototype for an Indian Sign Language (ISL) accessibility platform with three core features: Counter Kit, Learn Module (MediaPipe hand tracking), and Analytics Dashboard — backed by Supabase.

## ✨ Features

### 1. **Counter Kit** 🎬
- Touch-friendly interface with 10 ISL phrase buttons
- Category filtering (Hospital, Bank, Police, General, College)
- HTML5 video player for ISL videos
- Real-time click count tracking
- Responsive grid layout

### 2. **Learn Module** ✋
- Live webcam feed with MediaPipe hand tracking
- 21-point hand skeleton overlay
- Real-time pinch gesture detection (thumb-index distance)
- "Correct Sign!" validation feedback
- GPU-accelerated processing

### 3. **Analytics Dashboard** 📊
- Total interaction counts
- Most popular phrases
- Category breakdown charts
- Sortable phrase leaderboard
- Real-time data refresh

## 🛠️ Tech Stack

- **Frontend**: React 19 + Vite 8
- **Styling**: Tailwind CSS v4 (with custom Indian-inspired color palette)
- **Routing**: React Router v7
- **Backend/BaaS**: Supabase (PostgreSQL + RLS policies)
- **Computer Vision**: MediaPipe Hand Landmarker (@mediapipe/tasks-vision)
- **State Management**: React Hooks (useState, useEffect, useCallback)

## 📁 Project Structure

```
godsign-app/
├── src/
│   ├── components/
│   │   ├── counter-kit/
│   │   │   ├── CounterKit.jsx       # Main Counter Kit page
│   │   │   ├── PhraseButton.jsx     # Individual phrase button
│   │   │   └── VideoPlayer.jsx      # Video modal overlay
│   │   ├── learn/
│   │   │   └── LearnModule.jsx      # Webcam + MediaPipe tracking
│   │   ├── dashboard/
│   │   │   └── Dashboard.jsx        # Analytics view
│   │   └── layout/
│   │       ├── Navbar.jsx           # Top navigation
│   │       └── Layout.jsx           # Page wrapper
│   ├── lib/
│   │   └── supabaseClient.js        # Supabase initialization
│   ├── App.jsx                      # Router configuration
│   ├── App.css                      # Component-specific styles
│   ├── index.css                    # Tailwind v4 entry + theme
│   └── main.jsx                     # React entry point
├── scripts/
│   └── seed.js                      # Data seeding script
├── supabase/
│   └── schema.sql                   # Database schema
├── public/
│   └── videos/                      # Placeholder ISL videos
├── .env                             # Supabase credentials (you fill in)
└── package.json
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm/yarn
- A Supabase account (free tier works)

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Supabase

#### A. Create a Supabase Project
1. Go to [supabase.com](https://supabase.com) and create a free project
2. Wait for the database to initialize (~2 minutes)

#### B. Run the SQL Schema
1. Open your Supabase Dashboard → **SQL Editor**
2. Copy the contents of `supabase/schema.sql`
3. Paste and run it to create the `phrases` and `interaction_logs` tables

#### C. Get Your API Keys
1. Go to **Project Settings** → **API**
2. Copy your:
   - **Project URL** (looks like `https://xxxxx.supabase.co`)
   - **anon/public key** (starts with `eyJhbG...`)

#### D. Fill in Your `.env` File
```bash
# .env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOi...your-anon-key
```

### 3. Seed the Database

#### For Seeding Script (Recommended)
Create a `.env` file in the root with your **service_role** key (found in Supabase Dashboard → Settings → API):

```bash
# For seed.js script only
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

Then run:
```bash
node scripts/seed.js
```

This inserts 10 curated ISL phrases from the [Exploration-Lab/ISLTranslate](https://github.com/Exploration-Lab/ISLTranslate) dataset.

### 4. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 🎯 Usage

### Counter Kit
1. Navigate to the home page (`/`)
2. Filter phrases by category (All, Hospital, Bank, Police, General)
3. Tap any phrase button to play its ISL video
4. Click counts are automatically tracked in Supabase

### Learn Module
1. Navigate to `/learn`
2. Click "Start Camera" and allow webcam access
3. The 21-point hand skeleton will overlay your hand
4. Try making a pinch gesture (thumb tip touching index finger tip)
5. A green "Correct Sign!" alert will appear when detected

### Dashboard
1. Navigate to `/dashboard`
2. View total interactions, most popular phrase, and category breakdown
3. Browse the full phrase leaderboard sorted by click count
4. Click "Refresh Data" to update

## 🎨 Design System

The app uses a custom Tailwind v4 theme inspired by the Indian flag:

- **Primary**: Deep Indigo/Violet gradient (`#6366f1` → `#8b5cf6`)
- **Accent**: Warm Saffron/Amber (`#f59e0b`)
- **Surface**: Dark slate backgrounds (`#0f172a`)
- **Typography**: Inter font family
- **Effects**: Glassmorphism, smooth animations, glow effects

## 📦 Build for Production

```bash
npm run build
```

The optimized build will be in the `dist/` folder. Deploy to:
- **Vercel**: `vercel deploy`
- **Netlify**: Drag `dist/` to [netlify.com/drop](https://app.netlify.com/drop)
- **GitHub Pages**: Use [gh-pages](https://www.npmjs.com/package/gh-pages)

## 🧪 Verification

### Automated
```bash
# Build check
npm run build

# Seed script dry-run
node scripts/seed.js
```

### Manual
- Test all three routes (`/`, `/learn`, `/dashboard`)
- Tap phrase buttons → verify video opens & counts increment
- Grant webcam → verify hand skeleton draws & pinch detected
- Check dashboard → verify data loads from Supabase

## 🐛 Troubleshooting

### "Using demo data" message
- **Cause**: `.env` file not configured or Supabase credentials invalid
- **Fix**: Double-check your `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`

### Video player shows blank/error
- **Cause**: Placeholder video URLs point to non-existent files
- **Fix**: For prototype, this is expected. Replace `/videos/*.mp4` URLs with real ISL video links in the database

### MediaPipe fails to load
- **Cause**: Internet connection required to fetch WASM models from CDN
- **Fix**: Ensure you're online. Models are ~5MB and cached after first load

### Hand tracking not working
- **Cause**: Camera permissions denied or poor lighting
- **Fix**: Allow camera access in browser settings. Use good lighting and face camera directly

## 📊 Database Schema

### `phrases` Table
| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid | Primary key |
| `text_en` | text | English phrase text |
| `category` | text | Setting (hospital, bank, police, general, college) |
| `video_url` | text | Path to ISL video |
| `click_count` | integer | Number of times played |
| `created_at` | timestamptz | Timestamp |

### `interaction_logs` Table
| Column | Type | Description |
|--------|------|-------------|
| `id` | uuid | Primary key |
| `phrase_id` | uuid | Foreign key → phrases.id |
| `interacted_at` | timestamptz | Timestamp |

## 🔒 Security Notes

**Prototype-level RLS policies** are enabled:
- Anonymous users can read/update phrases (for counter increments)
- Anonymous users can insert interaction logs

For production, implement:
- User authentication (Supabase Auth)
- Admin-only phrase editing
- Rate limiting on increments

## 📝 Data Source

Phrases are sourced from the [Exploration-Lab/ISLTranslate](https://github.com/Exploration-Lab/ISLTranslate) dataset — a curated collection of 31k+ Indian Sign Language phrases. Since the full CSV is behind Git LFS, the seeding script uses a hardcoded subset of 10 real phrases suitable for public service counters.

## 🤝 Contributing

This is a prototype for demonstration purposes. To extend:
1. Add more phrases from the ISLTranslate dataset
2. Record real ISL videos and upload to Supabase Storage
3. Implement more gesture recognition patterns (swipe, wave, etc.)
4. Add user accounts and learning progress tracking
5. Build a phrase recording/upload workflow

## 📄 License

MIT License - feel free to use this as a base for your ISL accessibility projects.

## 🙏 Acknowledgments

- **ISL Dataset**: [Exploration-Lab/ISLTranslate](https://github.com/Exploration-Lab/ISLTranslate)
- **Hand Tracking**: [Google MediaPipe](https://developers.google.com/mediapipe)
- **Backend**: [Supabase](https://supabase.com)

---

Built with ❤️ for accessibility in India 🇮🇳
>>>>>>> 1cbf5ca (Initial commit)
>>>>>>> 65b5997 (Intial commit)

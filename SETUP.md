# 🚀 GodSign Setup Guide

Quick reference for getting your GodSign prototype up and running.

## ⚡ 1-Minute Setup

```bash
# 1. Install dependencies
npm install

# 2. Fill in your .env file with Supabase credentials
# (See step-by-step below)

# 3. Run the Supabase schema
# Copy supabase/schema.sql into Supabase SQL Editor and run it

# 4. Seed the database
node scripts/seed.js

# 5. Start the dev server
npm run dev
```

## 📋 Step-by-Step Setup

### Step 1: Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Sign up/login with GitHub
3. Click "New Project"
4. Fill in:
   - **Project Name**: godsign-app
   - **Database Password**: (generate a strong one)
   - **Region**: Choose closest to you
5. Click "Create new project"
6. Wait ~2 minutes for database to initialize

### Step 2: Get Your API Credentials

1. In Supabase Dashboard, go to **Settings** → **API**
2. You'll see two keys:
   - **Project URL** (e.g., `https://abcdefgh.supabase.co`)
   - **anon public** key (starts with `eyJhbG...`)
3. Copy both values

### Step 3: Configure .env File

Open `.env` in the project root and fill in:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

⚠️ **Important**: The keys must start with `VITE_` to be available in the browser.

### Step 4: Create Database Tables

1. In Supabase Dashboard, go to **SQL Editor**
2. Click "New Query"
3. Open `supabase/schema.sql` from your project
4. Copy the entire contents
5. Paste into the SQL Editor
6. Click "Run" or press `Ctrl+Enter`

You should see:
```
Success. No rows returned
```

This creates:
- `phrases` table (stores ISL phrases)
- `interaction_logs` table (tracks usage)
- RLS policies (security rules)

### Step 5: Seed the Database

For the seeding script, you need the **service_role** key (has admin privileges):

1. In Supabase Dashboard → **Settings** → **API**
2. Scroll down to "Project API keys"
3. Copy the `service_role` key (⚠️ keep this secret!)
4. Add to your `.env` file:

```env
# Add these for seed.js (optional - only needed once)
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

Then run:
```bash
node scripts/seed.js
```

Expected output:
```
🌱 GodSign — Seeding Supabase with ISL phrases...
🗑️  Clearing existing phrases...
📝 Inserting 10 ISL phrases...
✅ Successfully seeded phrases:
   1. [GENERAL] "Please show your ID card"
   2. [GENERAL] "Please wait for your turn"
   ...
🎉 Done! 10 phrases inserted into Supabase.
```

### Step 6: Start the App

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

You should see:
- ✅ Counter Kit with 10 phrase buttons
- ✅ Category filter tabs working
- ✅ Phrase buttons show category badges
- ✅ No "Using demo data" warning

## 🧪 Testing Each Feature

### Test Counter Kit
1. Go to home page (`/`)
2. Click any phrase button (e.g., "Please show your ID card")
3. Video player modal should open
4. Close the modal
5. Go to Dashboard (`/dashboard`)
6. Verify the click count increased by 1

### Test Learn Module
1. Go to `/learn`
2. Click "Start Camera"
3. Allow camera permissions
4. Wave your hand in front of the camera
5. You should see:
   - Green lines (hand skeleton)
   - Green dots (21 landmarks)
   - Red dots on thumb tip (4) and index tip (8)
6. Make a pinch gesture (thumb tip touches index tip)
7. Green "Correct Sign!" alert should appear

### Test Dashboard
1. Go to `/dashboard`
2. Verify you see:
   - Total interactions count
   - Most popular phrase
   - Active categories
   - Usage by category chart
   - Phrase leaderboard table
3. Click "Refresh Data" to update

## 🎬 Adding Real ISL Videos

The prototype uses placeholder video URLs like `/videos/show-id-card.mp4`. To add real videos:

### Option 1: Use Public YouTube Videos
1. Find ISL videos on YouTube
2. Use a service to get direct MP4 URLs (or embed via iframe)
3. Update video URLs in the database

### Option 2: Upload to Supabase Storage
1. In Supabase Dashboard → **Storage**
2. Create a new bucket: `isl-videos`
3. Make it public
4. Upload MP4 files
5. Get public URLs (looks like `https://xxx.supabase.co/storage/v1/object/public/isl-videos/video.mp4`)
6. Update the `video_url` column in the `phrases` table

### Option 3: Local Development
1. Create `public/videos/` folder in your project
2. Add MP4 files: `show-id-card.mp4`, `wait-for-turn.mp4`, etc.
3. The video player will automatically find them at `/videos/*.mp4`

## 🔍 Troubleshooting

### Issue: "Using demo data" warning
**Cause**: Supabase not configured or credentials invalid

**Fix**:
1. Check `.env` file exists and has correct values
2. Verify `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` start with those exact prefixes
3. Restart the dev server (`npm run dev`)

### Issue: Seeding script fails
**Cause**: Missing service_role key or wrong credentials

**Fix**:
1. Make sure you're using `SUPABASE_SERVICE_ROLE_KEY` (not `anon` key)
2. Check the URL matches exactly
3. Run with explicit env vars:
```bash
SUPABASE_URL=https://xxx.supabase.co SUPABASE_SERVICE_ROLE_KEY=ey... node scripts/seed.js
```

### Issue: Video player blank
**Cause**: Video URLs point to non-existent files

**Fix**: This is expected in prototype mode. See "Adding Real ISL Videos" above.

### Issue: Camera not working
**Cause**: Permissions denied or HTTPS required

**Fix**:
1. Allow camera in browser settings
2. Use `localhost` (works without HTTPS)
3. For production, deploy with HTTPS enabled

### Issue: Hand tracking not detecting
**Possible causes**:
- Poor lighting (use bright, even lighting)
- Hand too far from camera (stay within 1-2 feet)
- Internet down (MediaPipe WASM models load from CDN)
- Old browser (use Chrome/Edge latest)

## 📦 Deployment Checklist

Before deploying to production:

- [ ] Replace all placeholder video URLs with real ISL videos
- [ ] Remove demo fallback data from components
- [ ] Tighten RLS policies (require auth for writes)
- [ ] Set up user authentication (Supabase Auth)
- [ ] Enable rate limiting on Supabase
- [ ] Add error tracking (Sentry, LogRocket)
- [ ] Test on mobile devices
- [ ] Add analytics (PostHog, Plausible)
- [ ] Create admin panel for managing phrases
- [ ] Add more gesture patterns to Learn Module

## 🎓 Next Steps

1. **Expand the Dataset**: Add more phrases from [ISLTranslate CSV](https://github.com/Exploration-Lab/ISLTranslate)
2. **Record Videos**: Partner with ISL interpreters to create verified sign videos
3. **Build Admin Panel**: Create a CMS for adding/editing phrases
4. **Add User Accounts**: Let users save favorite phrases, track learning progress
5. **Mobile App**: Convert to React Native for iOS/Android
6. **Voice-to-ISL**: Integrate speech-to-text → phrase lookup
7. **Real-time Translation**: Use MediaPipe to recognize incoming signs

## 💡 Tips

- Use Chrome/Edge for best MediaPipe performance (GPU acceleration)
- Hand tracking works best with:
  - Good lighting (bright, even, no shadows)
  - Plain background (avoid busy patterns)
  - Clear view of full hand (don't crop fingers)
- The pinch threshold is `0.05` (normalized distance). Adjust in `LearnModule.jsx` if needed.
- Dashboard refreshes on mount. Add auto-refresh with `setInterval()` if needed.

## 📞 Support

If you get stuck:
1. Check browser console for errors
2. Verify Supabase tables exist (Dashboard → Table Editor)
3. Test Supabase connection:
```js
// In browser console
const { data } = await supabase.from('phrases').select('*')
console.log(data)
```

---

Happy building! 🚀

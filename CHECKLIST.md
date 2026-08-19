# ✅ GodSign Setup Checklist

Use this checklist to get your GodSign app running from scratch.

## 📋 Pre-Flight Checklist

### Environment Setup
- [ ] Node.js 18+ installed (`node --version`)
- [ ] npm or yarn installed (`npm --version`)
- [ ] Modern browser (Chrome/Edge recommended)
- [ ] Good internet connection (for MediaPipe WASM models)

### Supabase Setup
- [ ] Supabase account created at [supabase.com](https://supabase.com)
- [ ] New project created (wait ~2 minutes for DB initialization)
- [ ] Project URL copied (Settings → API)
- [ ] `anon` public key copied (Settings → API)
- [ ] `service_role` key copied (Settings → API) — for seeding only

## 🚀 Installation Steps

### 1. Install Dependencies
```bash
cd d:\Coding\Current_working\Godsign\godsign-app
npm install
```
- [ ] Dependencies installed without errors
- [ ] `node_modules/` folder created

### 2. Configure Environment Variables
```bash
# Open .env file and fill in:
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOi...

# For seed.js script (optional):
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOi...
```
- [ ] `.env` file updated with your credentials
- [ ] Keys start with correct prefixes (`VITE_` for frontend)

### 3. Create Database Tables
```bash
# 1. Open Supabase Dashboard
# 2. Go to SQL Editor
# 3. Copy contents of supabase/schema.sql
# 4. Paste and run in SQL Editor
```
- [ ] `phrases` table created
- [ ] `interaction_logs` table created
- [ ] Indexes created
- [ ] RLS policies enabled
- [ ] No errors in SQL Editor

### 4. Seed the Database
```bash
node scripts/seed.js
```
- [ ] Script runs without errors
- [ ] 10 phrases inserted
- [ ] Success message displayed
- [ ] Verify in Supabase: Table Editor → `phrases` → 10 rows

### 5. Start Development Server
```bash
npm run dev
```
**OR** double-click `start.bat`

- [ ] Server starts on `http://localhost:5173`
- [ ] No console errors
- [ ] Browser opens automatically

## 🧪 Feature Testing Checklist

### Counter Kit (`/`)
- [ ] Page loads without errors
- [ ] 10 phrase buttons visible
- [ ] Category filter tabs work (All, Hospital, Bank, Police, General)
- [ ] Clicking a phrase opens video modal
- [ ] Video player has controls
- [ ] Closing modal works (X button or ESC key)
- [ ] No "Using demo data" warning (if Supabase configured)
- [ ] Click counts increment in database

**Test Flow**:
1. Click "Please show your ID card" phrase
2. Video modal opens
3. Close modal
4. Go to Dashboard → verify count increased

### Learn Module (`/learn`)
- [ ] Page loads without errors
- [ ] "Start Camera" button visible
- [ ] Click "Start Camera"
- [ ] Browser asks for camera permission
- [ ] Allow camera access
- [ ] Webcam feed displays
- [ ] Show hand to camera
- [ ] Green skeleton lines appear
- [ ] 21 green dots (landmarks) visible
- [ ] Red dots on thumb tip (4) and index tip (8)
- [ ] Hand count shows "1 hand detected"
- [ ] Make pinch gesture (thumb touches index)
- [ ] "Correct Sign!" green alert appears
- [ ] "Stop Camera" button stops the feed

**Troubleshooting**:
- If skeleton doesn't appear → Check internet (MediaPipe loads from CDN)
- If camera denied → Allow in browser settings (chrome://settings/content/camera)
- If gesture not detected → Make sure thumb tip fully touches index tip

### Dashboard (`/dashboard`)
- [ ] Page loads without errors
- [ ] 3 stat cards display (Total Interactions, Most Popular, Active Categories)
- [ ] "Usage by Category" section shows category cards
- [ ] Phrase leaderboard table displays
- [ ] Table shows: Rank, Phrase, Category, Click Count
- [ ] Top 3 have medal emojis (🥇🥈🥉)
- [ ] Hover effect on table rows works
- [ ] "Refresh Data" button works
- [ ] No "Using demo data" warning (if Supabase configured)

**Test Flow**:
1. Note "Total Interactions" number
2. Go to Counter Kit
3. Click any phrase 3 times
4. Return to Dashboard
5. Click "Refresh Data"
6. Verify count increased by 3

### Navigation
- [ ] Navbar visible on all pages
- [ ] GodSign logo visible
- [ ] Three nav links: Counter Kit, Learn ISL, Dashboard
- [ ] Clicking each link navigates correctly
- [ ] Active link highlighted
- [ ] Mobile menu works (resize browser to <768px)
- [ ] Hamburger icon appears on mobile
- [ ] Clicking hamburger opens menu

## 🎨 Visual Quality Checklist

### Design Elements
- [ ] Dark background with subtle gradients
- [ ] Glassmorphism effects visible (translucent cards with blur)
- [ ] Indian flag colors present (indigo/violet + saffron/amber)
- [ ] Smooth animations on page load
- [ ] Hover effects on buttons
- [ ] Loading shimmer effects work
- [ ] Icons and emojis display correctly

### Responsiveness
- [ ] Desktop view (1920x1080) looks good
- [ ] Laptop view (1366x768) looks good
- [ ] Tablet view (768x1024) looks good
- [ ] Mobile view (375x667) looks good
- [ ] Text is readable at all sizes
- [ ] Buttons are touch-friendly (not too small)

## 🔧 Build & Deployment Checklist

### Build Verification
```bash
npm run build
```
- [ ] Build completes without errors
- [ ] `dist/` folder created
- [ ] `dist/index.html` exists
- [ ] `dist/assets/` folder has CSS and JS files
- [ ] Bundle size reasonable (~600 KB JS, ~35 KB CSS)

### Pre-Deployment
- [ ] All `.env` values are production URLs
- [ ] Video URLs point to real ISL videos (not placeholders)
- [ ] RLS policies reviewed and tightened
- [ ] Error tracking configured (optional: Sentry)
- [ ] Analytics configured (optional: PostHog)

### Deployment Options
**Vercel**:
```bash
npm install -g vercel
vercel deploy
```
- [ ] Project deployed
- [ ] Environment variables set in Vercel dashboard
- [ ] Production URL works

**Netlify**:
- [ ] Drag `dist/` folder to [netlify.com/drop](https://app.netlify.com/drop)
- [ ] Site published
- [ ] Environment variables set in Netlify dashboard

**GitHub Pages**:
```bash
npm install -g gh-pages
npm run build
gh-pages -d dist
```
- [ ] Deployed to GitHub Pages
- [ ] Update `base` in `vite.config.js` if needed

## 🐛 Common Issues & Fixes

### Issue: "Using demo data" warning
**Solution**:
- [ ] Check `.env` file exists in project root
- [ ] Verify `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are set
- [ ] Restart dev server (`npm run dev`)

### Issue: Seed script fails
**Solution**:
- [ ] Use `SUPABASE_SERVICE_ROLE_KEY` (not `anon` key)
- [ ] Check credentials are correct
- [ ] Verify schema was run in Supabase SQL Editor

### Issue: Video player blank
**Solution**:
- [ ] This is expected in prototype (videos are placeholders)
- [ ] Upload real MP4 files to Supabase Storage
- [ ] Update `video_url` in database

### Issue: Hand tracking not working
**Solution**:
- [ ] Check internet connection (MediaPipe loads from CDN)
- [ ] Use good lighting
- [ ] Try Chrome/Edge (better GPU support)
- [ ] Clear browser cache and reload

### Issue: Camera permission denied
**Solution**:
- [ ] Check browser settings: chrome://settings/content/camera
- [ ] Use `localhost` (HTTPS not required)
- [ ] Reload page and allow when prompted

## 📚 Documentation Reference

- **README.md** → Main project overview & features
- **SETUP.md** → Detailed step-by-step setup guide
- **FEATURES.md** → Technical feature documentation
- **IMPLEMENTATION_SUMMARY.md** → What was built
- **CHECKLIST.md** → This file

## ✅ Final Verification

Before considering setup complete:

- [ ] Counter Kit works (phrases load, videos open, counts increment)
- [ ] Learn Module works (camera starts, hand tracking active, gestures detected)
- [ ] Dashboard works (stats display, leaderboard updates)
- [ ] Navigation works (all routes accessible)
- [ ] No console errors
- [ ] Mobile view works
- [ ] Build succeeds (`npm run build`)

## 🎉 Success!

If all checkboxes are checked, your GodSign app is fully operational!

**Next Steps**:
1. Add more phrases from ISLTranslate dataset
2. Record/source real ISL videos
3. Implement user authentication
4. Add more gesture patterns
5. Deploy to production

---

**Need Help?**
- Check browser console for errors
- Verify Supabase tables in Table Editor
- Test Supabase connection: `supabase.from('phrases').select('*')`
- Review SETUP.md for detailed instructions

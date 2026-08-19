# 🎯 GodSign Feature Overview

## 📱 User Interface

### Color Palette (Indian Flag Inspired)
```
Primary: Deep Indigo/Violet (#6366f1 → #8b5cf6)
Accent: Warm Saffron/Amber (#f59e0b)
Background: Dark Slate (#0f172a)
Glass Effects: Translucent white overlays with blur
```

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300-900
- **Hierarchy**: Large headings, readable body text

## 🤟 Feature 1: Counter Kit

**Route**: `/` (Home)

**Purpose**: Quick ISL phrase playback for reception counters

**Components**:
- `CounterKit.jsx` - Main container with data fetching & category filtering
- `PhraseButton.jsx` - Individual phrase cards with touch-friendly UI
- `VideoPlayer.jsx` - Modal video player with autoplay

**Key Features**:
1. **Category Filtering**
   - All Phrases (default)
   - 🏥 Hospital
   - 🏦 Bank
   - 🚔 Police
   - 📋 General
   - 🎓 College

2. **Phrase Buttons**
   - Large, touch-friendly cards (responsive grid)
   - Category-colored badges
   - Emoji icons for visual recognition
   - Hover effects with scale & glow
   - Press animation on tap

3. **Video Player**
   - Fullscreen modal overlay
   - HTML5 `<video>` with controls
   - Autoplay on open
   - Keyboard shortcut (ESC to close)
   - Displays phrase text & category

4. **Usage Tracking**
   - Increments `click_count` in Supabase on tap
   - Logs interaction to `interaction_logs` table
   - Real-time local state update

5. **Demo Mode**
   - Fallback to hardcoded phrases if Supabase not configured
   - Shows warning banner with setup instructions

**User Flow**:
```
User sees grid of phrases
  → Filters by category (optional)
  → Taps phrase button
  → Video modal opens & autoplays
  → Click count increments in DB
  → User closes modal (X or ESC)
```

## ✋ Feature 2: Learn Module

**Route**: `/learn`

**Purpose**: Practice ISL signs with real-time hand tracking feedback

**Component**: `LearnModule.jsx`

**Key Features**:
1. **Webcam Integration**
   - `navigator.mediaDevices.getUserMedia()` API
   - 1280x720 ideal resolution
   - Front-facing camera ("user" mode)
   - Permission handling with error states

2. **MediaPipe Hand Landmarker**
   - 21 3D hand landmarks per hand
   - GPU acceleration (delegate: "GPU")
   - Video mode (real-time processing)
   - Detects up to 2 hands simultaneously
   - Confidence thresholds: 0.5 (detection, presence, tracking)

3. **Visual Overlay**
   - Canvas element positioned over video
   - 21 green dots (landmarks)
   - Green lines connecting landmarks (hand skeleton)
   - Red dots on thumb tip (4) and index tip (8)
   - Responsive canvas sizing

4. **Gesture Recognition**
   - **Pinch Detection**: Thumb tip (landmark 4) ↔ Index tip (landmark 8)
   - Euclidean distance calculation in 3D space
   - Threshold: `< 0.05` (normalized coordinates)
   - Debouncing: 1.5 second cooldown between detections
   - Green success alert on detection

5. **UI Controls**
   - Start/Stop camera toggle buttons
   - Camera status indicator (green pulse dot)
   - Hand count display ("1 hand detected")
   - Error messages for permissions/failures
   - Loading state during camera initialization

6. **Technical Info Panel**
   - Shows 3 info cards: Hand Detection, Gesture Recognition, Learn ISL
   - Technical details section with implementation specifics

**User Flow**:
```
User clicks "Start Camera"
  → Browser asks for camera permission
  → User allows access
  → Webcam feed displays
  → MediaPipe loads WASM models (5MB, CDN)
  → User shows hand to camera
  → 21-point skeleton draws in real-time
  → User makes pinch gesture
  → System detects thumb-index distance < threshold
  → "Correct Sign!" alert appears for 2 seconds
```

**Hand Landmark Map**:
```
Thumb:  0 → 1 → 2 → 3 → 4 (tip)
Index:  5 → 6 → 7 → 8 (tip)
Middle: 9 → 10 → 11 → 12 (tip)
Ring:   13 → 14 → 15 → 16 (tip)
Pinky:  17 → 18 → 19 → 20 (tip)
Wrist:  0 (base)
```

## 📊 Feature 3: Analytics Dashboard

**Route**: `/dashboard`

**Purpose**: Track Counter Kit usage patterns and popular phrases

**Component**: `Dashboard.jsx`

**Key Features**:
1. **Summary Stats (3 Cards)**
   - **Total Interactions**: Sum of all phrase click counts
   - **Most Popular Phrase**: Highest click_count phrase
   - **Active Categories**: Count of unique categories in use

2. **Category Breakdown**
   - Horizontal grid of category cards
   - Shows total interactions per category
   - Color-coded badges matching Counter Kit

3. **Phrase Leaderboard**
   - Sortable table: Rank, Phrase, Category, Click Count
   - 🥇🥈🥉 medals for top 3 phrases
   - Hover effects on rows
   - Real-time data from Supabase

4. **Refresh Button**
   - Manual data refresh
   - Shows loading state during fetch

5. **Demo Mode**
   - Fallback stats if Supabase not configured
   - Warning banner with setup instructions

**Data Flow**:
```
Dashboard mounts
  → Fetches all phrases from Supabase
  → Calculates stats (total, most popular, category breakdown)
  → Renders stat cards + leaderboard
  → User clicks "Refresh"
  → Re-fetches data and updates UI
```

## 🗄️ Database Schema

### `phrases` Table
Stores ISL phrase data and click counts.

```sql
CREATE TABLE phrases (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  text_en     text NOT NULL,
  category    text NOT NULL CHECK (category IN ('hospital', 'bank', 'police', 'general', 'college')),
  video_url   text NOT NULL,
  click_count integer DEFAULT 0,
  created_at  timestamptz DEFAULT now()
);
```

**Indexes**:
- `idx_phrases_category` on `category` (fast filtering)
- `idx_phrases_click_count` on `click_count DESC` (leaderboard queries)

### `interaction_logs` Table
Granular log of every phrase interaction (for analytics).

```sql
CREATE TABLE interaction_logs (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  phrase_id     uuid NOT NULL REFERENCES phrases(id) ON DELETE CASCADE,
  interacted_at timestamptz DEFAULT now()
);
```

**Indexes**:
- `idx_interaction_logs_time` on `interacted_at DESC` (time-range queries)
- `idx_interaction_logs_phrase` on `phrase_id` (phrase-specific analytics)

### Row Level Security (RLS)
Prototype-level policies (⚠️ production needs auth):

```sql
-- Anyone can read phrases
CREATE POLICY "Allow public read on phrases" ON phrases FOR SELECT USING (true);

-- Anyone can update click_count (for counter increments)
CREATE POLICY "Allow public update click_count" ON phrases FOR UPDATE USING (true);

-- Anyone can insert phrases (for seeding)
CREATE POLICY "Allow public insert on phrases" ON phrases FOR INSERT WITH CHECK (true);

-- Anyone can log interactions
CREATE POLICY "Allow public insert on interaction_logs" ON interaction_logs FOR INSERT WITH CHECK (true);

-- Anyone can read logs (for dashboard)
CREATE POLICY "Allow public read on interaction_logs" ON interaction_logs FOR SELECT USING (true);
```

## 🎨 Design Patterns

### Glassmorphism
```css
.glass-strong {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.15);
}
```

### Gradient Buttons
```css
.gradient-primary {
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
}
```

### Micro-animations
- Fade in: 0.5s ease-out
- Slide up: 0.6s ease-out with stagger
- Scale on hover: 1.05x
- Press effect: 0.98x on active

### Responsive Grid
```jsx
// Phrase buttons
grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5

// Dashboard stats
grid-cols-1 md:grid-cols-3
```

## 🔧 Technical Stack

### Frontend
- **React 19.2.8**: Latest with improved hooks & performance
- **Vite 8.2.0**: Fast bundler with HMR
- **React Router 7.18.2**: Client-side routing with nested layouts
- **Tailwind CSS 4.3.3**: Utility-first styling with v4 `@theme` syntax

### Backend/BaaS
- **Supabase**: PostgreSQL + real-time subscriptions + RLS
- **`@supabase/supabase-js` 2.112.3**: JavaScript client

### Computer Vision
- **`@mediapipe/tasks-vision` 1.0.1**: Hand Landmarker model
- **WASM Runtime**: ~5MB models loaded from Google CDN
- **Canvas API**: 2D drawing for skeleton overlay

### Dev Tools
- **oxlint**: Fast linter (alternative to ESLint)
- **Vite Dev Server**: HMR with 100ms rebuild times

## 📦 Bundle Size

```
dist/index.html                   0.46 kB
dist/assets/index-*.css          35.46 kB (gzip: 7.07 kB)
dist/assets/index-*.js          617.40 kB (gzip: 179.35 kB)
```

**Bundle Breakdown**:
- React + React DOM: ~140 KB
- MediaPipe WASM models: ~5 MB (loaded separately from CDN)
- Supabase client: ~80 KB
- React Router: ~30 KB
- App code: ~40 KB

## 🚀 Performance Optimizations

1. **Lazy Loading**
   - MediaPipe models load on `/learn` route only
   - Video files stream on-demand (not bundled)

2. **GPU Acceleration**
   - MediaPipe uses WebGL for hand tracking
   - Canvas rendering optimized with `requestAnimationFrame`

3. **Debouncing**
   - Gesture detection has 1.5s cooldown
   - Prevents multiple rapid triggers

4. **Memoization**
   - `useCallback` for event handlers
   - Prevents unnecessary re-renders

5. **Efficient Updates**
   - Local state updates before DB sync
   - Optimistic UI patterns

## 🔐 Security Considerations

### Current (Prototype)
- ✅ Anonymous read/write access
- ✅ RLS enabled (basic policies)
- ✅ HTTPS required for MediaPipe
- ✅ Env vars for credentials

### Production Recommendations
- 🔒 User authentication (Supabase Auth)
- 🔒 Admin-only phrase editing
- 🔒 Rate limiting (1 click/second per phrase)
- 🔒 IP-based abuse prevention
- 🔒 Video CDN with signed URLs
- 🔒 CORS restrictions on API

## 📱 Mobile Responsiveness

### Breakpoints
```
sm:  640px  (tablets portrait)
md:  768px  (tablets landscape)
lg:  1024px (laptops)
xl:  1280px (desktops)
```

### Mobile-First Features
- Touch-friendly button sizes (min 44x44px)
- Hamburger menu on small screens
- Single-column layout on mobile
- Optimized font sizes (base 16px)
- Tap feedback with scale animations

## 🎯 Accessibility (A11y)

### Implemented
- ✅ Semantic HTML (`<nav>`, `<main>`, `<button>`)
- ✅ ARIA labels (`aria-label`, `aria-selected`)
- ✅ Keyboard navigation (Tab, Enter, ESC)
- ✅ Focus indicators (visible outlines)
- ✅ Color contrast (WCAG AA compliant)

### Future Enhancements
- 🔮 Screen reader announcements for gesture detection
- 🔮 Caption support for videos
- 🔮 High contrast mode toggle
- 🔮 Keyboard-only navigation for Learn Module

---

**Last Updated**: February 2026
**Version**: 1.0.0 (MVP)

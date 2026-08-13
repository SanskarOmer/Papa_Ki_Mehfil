# Implementation Plan - "Papa ki Mehfil" (पापा की महफ़िल) 🌧️📻

A nostalgic, atmospheric web application built around classic Hindi songs and old-school memories. Set against a rainy evening balcony view of a cozy Indian neighborhood, the app combines GSAP-powered mouse parallax, canvas rain physics, a glassmorphic music player, and interactive audio elements.

---

## Technical Overview & Concept Architecture

### 1. The Visual & Layering Stack (Z-Index Depth Map)
To achieve realistic depth when the user moves their mouse, the scene is divided into distinct parallax layers moving at different speed multipliers:

```
┌─────────────────────────────────────────────────────────┐  Z-INDEX
│  Layer 4: Glassmorphic UI & Spotify-style Player        │  (z: 40)
├─────────────────────────────────────────────────────────┤
│  Layer 3: Foreground Balcony (Chair, Chai Steam, Radio) │  (z: 30)
├─────────────────────────────────────────────────────────┤
│  Layer 2: Rain Canvas & Atmospheric Mist                │  (z: 20)
├─────────────────────────────────────────────────────────┤
│  Layer 1: Midground Neighborhood & Streetlights         │  (z: 10)
├─────────────────────────────────────────────────────────┤
│  Layer 0: Far Sky & City Skyline Silhouette             │  (z: 0)
└─────────────────────────────────────────────────────────┘
```

### 2. Tech Stack Choices
- **Vite + Vanilla JS**: Fast, lightweight, zero framework overhead. Perfect for direct DOM manipulation, high-performance Canvas loops, and learning core web technologies step-by-step.
- **GSAP (GreenSock Animation Platform)**: Industry standard for 60fps smooth physics animations, mouse parallax interpolation (`gsap.quickTo`), and micro-animations (light flickering, steam floating, plant swaying).
- **HTML5 Canvas 2D API**: Renders hundreds of independent rain drops and splash particles efficiently without DOM clutter.
- **HTML5 Audio + Web Audio API**: Manages song playback, rain ambient sound overlay, audio frequency visualizer, and radio tuning effects.
- **Modern CSS3 (Glassmorphism & Flex/Grid)**: Uses `backdrop-filter: blur()`, translucent HSL gradients, and custom Hindi Google Fonts (`Rozha One` / `Yatra One` / `Noto Serif Devanagari`).

---

## User Learning Goals & Concepts Taught

1. **GSAP Mouse Parallax**: How to calculate mouse coordinates normalized from `-0.5` to `+0.5` and bind them smoothly to element offsets with inertia.
2. **Canvas Rain Physics**: Creating a `requestAnimationFrame` render loop, updating particle positions, resetting off-screen drops, and adding splash effects.
3. **Glassmorphism CSS**: Crafting modern frosted glass panels using `backdrop-filter`, subtle linear borders, and backdrop shadows.
4. **Web Audio API**: Loading audio tracks, building play/pause/seek controls, and extracting frequency data for visualizers.
5. **Clean Modular Project Structure**: Organizing code into clean, single-responsibility ES modules (`parallax.js`, `rain.js`, `player.js`, `audio.js`).

---

## Project Structure & File Layout

```
papa-ki-mehfil/
├── index.html              # Main HTML container & DOM layer setup
├── package.json            # Vite & GSAP dependencies
├── public/
│   ├── audio/              # Father's playlist MP3s + rain ambiance audio
│   └── images/             # Cutout layer assets (background, balcony, radio, plants)
├── src/
│   ├── styles/
│   │   ├── main.css        # Base reset, CSS variables, typography
│   │   ├── layers.css      # Scene parallax positioning & z-index rules
│   │   └── player.css      # Glassmorphism music player & UI components
│   ├── scripts/
│   │   ├── rain.js         # Canvas rain particle engine
│   │   ├── parallax.js     # GSAP cursor follow physics
│   │   ├── player.js       # UI state, playlist, controls
│   │   └── audio.js        # HTML5 Audio engine & Web Audio visualizer
│   └── main.js             # Application entry point & orchestration
└── implementation_plan.md  # Step-by-step breakdown & learning guide
```

---

## Proposed Implementation Milestones (Step-by-Step)

### Milestone 1: Project Setup & Layered HTML/CSS Skeleton
- Initialize Vite project structure with dependencies (`gsap`).
- Build `index.html` structure with exact z-index layering containers.
- Setup custom CSS variables (dark night colors, frosted glass tokens, Google fonts for English and Devanagari Hindi text).

### Milestone 2: Canvas Rain & Atmospheric Layer Engine (`rain.js`)
- Implement HTML5 `<canvas>` that resizes dynamically with the browser window.
- Write raindrop particle system with velocity, length, opacity, and angle.
- Add ground/ledge splash particle physics.
- Add ambient sound toggle for soothing background rain audio.

### Milestone 3: GSAP Mouse Movement Parallax Engine (`parallax.js`)
- Bind `mousemove` events to calculate normalized cursor offsets (`x`, `y`).
- Use GSAP `quickTo` for butter-smooth movement interpolation without lag or stutter.
- Assign differential displacement multipliers:
  - Sky: `10px` offset
  - Midground: `25px` offset
  - Foreground (Radio/Plants): `50px` offset
  - UI Header: `15px` subtle float
- Add micro-animations: warm streetlight flickering, subtle plant leaf sway, and SVG chai steam animation.

### Milestone 4: Glassmorphic Spotify-Style Music Player (`player.js` & `player.css`)
- Design floating glassmorphic music player bottom bar & collapsible drawer.
- Implement Glassmorphism styling (`backdrop-filter: blur(16px)`, translucent border, drop shadow).
- Add song metadata display (Track name in Hindi & English, Artist, Album art / cassette art).
- Controls: Play/Pause, Next/Prev, Seek Bar, Volume Control, Mute toggle, Playlist drawer.

### Milestone 5: Playlist Data & Audio Playback Engine (`audio.js`)
- Create curated nostalgic playlist dataset (classic songs, timeless melodies).
- Connect HTML5 Audio elements with full event handling (`timeupdate`, `ended`, `play`, `pause`).
- Add Web Audio API frequency visualizer reacting to song bass/treble.

---

## Verification Plan

### Automated Verification
- Verify Vite build compiles clean without JS module or CSS syntax errors (`npm run build`).

### Manual Verification
- Test cursor movement across screen to confirm smooth GSAP parallax depth across all 5 layers.
- Check canvas rain rendering on window resize and high-DPI screens.
- Test play, pause, seek, volume, next track, previous track, and playlist drawer interactions.
- Verify glassmorphism visuals on dark/light areas of the scene background.

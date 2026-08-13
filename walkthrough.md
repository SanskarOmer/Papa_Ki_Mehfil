# Walkthrough - "Papa ki Mehfil" (पापा की महफ़िल) 🌧️📻

We have updated **Papa ki Mehfil** to use **`Reference1.png`** as the main background artwork, layered beneath a minimal dynamic canvas rain engine, GSAP 3D depth parallax, and a Deluxe Saloon-inspired minimal glassmorphic music player.

---

## 🛠️ Architecture & Changes Made

### 1. Artwork Background Layer ([`index.html`](file:///c:/Users/hp/Desktop/Papa%20ki%20Mehfil/index.html) & [`layers.css`](file:///c:/Users/hp/Desktop/Papa%20ki%20Mehfil/src/styles/layers.css))
- **Background**: [`public/images/bg-terrace.png`](file:///c:/Users/hp/Desktop/Papa%20ki%20Mehfil/public/images/bg-terrace.png) (copy of `Reference1.png`).
- Applied subtle GSAP parallax sway (`scale(1.05)`) when the cursor moves across the viewport.

### 2. Minimal Canvas Rain Engine ([`rain.js`](file:///c:/Users/hp/Desktop/Papa%20ki%20Mehfil/src/scripts/rain.js))
- Configured fine, semi-transparent raindrops (`opacity: 0.1-0.35`, `width: 0.8-1.2px`) with realistic velocity and faint wind angle.
- Adds splash physics at the rooftop ledge height.

### 3. Interactive Vintage Radio Hotspot
- An interactive hotspot container ([`.radio-hotspot`](file:///c:/Users/hp/Desktop/Papa%20ki%20Mehfil/src/styles/layers.css#L74)) is overlayed over the vintage radio sitting on the concrete ledge in `Reference1.png`. Tapping or clicking the radio tunes channels and skips to the next track!

### 4. Minimal Deluxe Saloon-style Floating Player ([`player.css`](file:///c:/Users/hp/Desktop/Papa%20ki%20Mehfil/src/styles/player.css))
- Minimal pill shape player container floating at the bottom.
- Live clock in top-left, online listener badge in top-center (`🟢 725 listening`), action pills in top-right.
- Prominent central Devanagari Hindi title **"पापा की महफ़िल"**.

---

## ⚡ How to Run Locally

```bash
cd "c:\Users\hp\Desktop\Papa ki Mehfil"
npm run dev
```

Visit `http://127.0.0.1:5173/` in your browser!

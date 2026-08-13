/**
 * Papa ki Mehfil - Application Entry Point
 * Orchestrates RainEngine, ParallaxEngine, AudioEngine, and PlayerUI.
 */

import { RainEngine } from './scripts/rain.js';
import { ParallaxEngine } from './scripts/parallax.js';
import { AudioEngine } from './scripts/audio.js';
import { PlayerUI } from './scripts/player.js';

document.addEventListener('DOMContentLoaded', () => {
  console.log("🌧️ Papa ki Mehfil - Initializing Rainy Balcony & Retro Radio...");

  // 1. Initialize Canvas Rain & Splash Particle Physics Engine
  const rainEngine = new RainEngine('rainCanvas');

  // 2. Initialize GSAP Cursor Parallax & Depth Physics Engine
  const parallaxEngine = new ParallaxEngine();

  // 3. Initialize Audio Playback & Web Audio Synthesis Engine
  const audioEngine = new AudioEngine();

  // 4. Initialize Spotify-style UI Controller & Vintage Radio State
  const playerUI = new PlayerUI(audioEngine);

  // Smooth fade-in on startup
  document.body.style.opacity = '1';
});

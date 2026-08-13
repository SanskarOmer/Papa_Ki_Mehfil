import { RainEngine } from './scripts/rain.js';
import { ParallaxEngine } from './scripts/parallax.js';
import { AudioEngine } from './scripts/audio.js';
import { PlayerUI } from './scripts/player.js';

document.addEventListener('DOMContentLoaded', () => {
  const rainEngine = new RainEngine('rainCanvas');
  const parallaxEngine = new ParallaxEngine();
  const audioEngine = new AudioEngine();
  const playerUI = new PlayerUI(audioEngine);

  document.body.style.opacity = '1';
});

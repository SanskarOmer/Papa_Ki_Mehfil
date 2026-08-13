
import { gsap } from 'gsap';


export const PARALLAX_CONFIG = {

  duration: 0.25,

  ease: 'power3.out',

  maxDisplacement: 750
};

export class ParallaxEngine {
  constructor() {
    this.layers = document.querySelectorAll('.parallax-layer');
    this.quickSetters = [];
    this.init();
  }

  init() {
    this.layers.forEach((layer) => {
      const depth = parseFloat(layer.getAttribute('data-depth')) || 0;
      if (depth === 0) return;

      // Initialize GSAP quickTo setters with responsive duration
      const xTo = gsap.quickTo(layer, 'x', {
        duration: PARALLAX_CONFIG.duration,
        ease: PARALLAX_CONFIG.ease
      });

      const yTo = gsap.quickTo(layer, 'y', {
        duration: PARALLAX_CONFIG.duration,
        ease: PARALLAX_CONFIG.ease
      });

      this.quickSetters.push({ depth, xTo, yTo });
    });

    window.addEventListener('mousemove', (e) => this.onMouseMove(e));

    if (window.DeviceOrientationEvent) {
      window.addEventListener('deviceorientation', (e) => this.onDeviceOrientation(e));
    }
  }

  onMouseMove(e) {
    // Normalize coordinates from -0.5 to +0.5 relative to viewport center
    const normX = (e.clientX / window.innerWidth) - 0.5;
    const normY = (e.clientY / window.innerHeight) - 0.5;

    // Apply differential displacement per depth
    this.quickSetters.forEach(({ depth, xTo, yTo }) => {
      const maxOffset = PARALLAX_CONFIG.maxDisplacement * depth;
      xTo(normX * maxOffset);
      yTo(normY * maxOffset);
    });
  }

  onDeviceOrientation(e) {
    if (!e.gamma || !e.beta) return;
    const normX = e.gamma / 45;
    const normY = (e.beta - 45) / 45;

    this.quickSetters.forEach(({ depth, xTo, yTo }) => {
      const maxOffset = (PARALLAX_CONFIG.maxDisplacement * 0.6) * depth;
      xTo(normX * maxOffset);
      yTo(normY * maxOffset);
    });
  }
}

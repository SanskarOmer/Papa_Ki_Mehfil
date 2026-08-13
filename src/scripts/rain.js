/**
 * Minimal Canvas Rain Engine
 * Renders fine, subtle falling raindrops over the Reference1 background artwork.
 */

export class RainEngine {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext('2d');
    this.drops = [];
    this.splashes = [];
    this.dropCount = 140; // Minimal particle count
    this.isRunning = false;

    this.init();
  }

  init() {
    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.createDrops();
    this.start();
  }

  resize() {
    this.width = this.canvas.width = window.innerWidth;
    this.height = this.canvas.height = window.innerHeight;
  }

  createDrops() {
    this.drops = [];
    for (let i = 0; i < this.dropCount; i++) {
      this.drops.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        length: Math.random() * 20 + 12,
        speedY: Math.random() * 10 + 12,
        speedX: Math.random() * 1.5 - 0.75, // subtle slant
        opacity: Math.random() * 0.25 + 0.1, // soft minimal opacity
        width: Math.random() * 0.4 + 0.8 // thin elegant line
      });
    }
  }

  createSplash(x, y) {
    const particleCount = Math.floor(Math.random() * 2) + 1;
    for (let i = 0; i < particleCount; i++) {
      this.splashes.push({
        x: x,
        y: y,
        vx: (Math.random() - 0.5) * 3,
        vy: -(Math.random() * 2.5 + 1),
        radius: Math.random() * 1.2 + 0.5,
        alpha: 0.6,
        decay: Math.random() * 0.04 + 0.03
      });
    }
  }

  update() {
    const ledgeY = this.height * 0.82; // Rooftop ledge height in Reference1.png

    for (let drop of this.drops) {
      drop.y += drop.speedY;
      drop.x += drop.speedX;

      if (drop.y >= ledgeY) {
        if (Math.random() > 0.6) {
          this.createSplash(drop.x, ledgeY);
        }
        drop.y = -drop.length;
        drop.x = Math.random() * this.width;
      } else if (drop.y > this.height) {
        drop.y = -drop.length;
        drop.x = Math.random() * this.width;
      }
    }

    for (let i = this.splashes.length - 1; i >= 0; i--) {
      const s = this.splashes[i];
      s.x += s.vx;
      s.y += s.vy;
      s.vy += 0.18;
      s.alpha -= s.decay;

      if (s.alpha <= 0) {
        this.splashes.splice(i, 1);
      }
    }
  }

  draw() {
    this.ctx.clearRect(0, 0, this.width, this.height);

    // Draw Raindrops
    for (let drop of this.drops) {
      this.ctx.beginPath();
      this.ctx.moveTo(drop.x, drop.y);
      this.ctx.lineTo(drop.x + drop.speedX * 2, drop.y + drop.length);
      this.ctx.strokeStyle = `rgba(180, 205, 235, ${drop.opacity})`;
      this.ctx.lineWidth = drop.width;
      this.ctx.stroke();
    }

    // Draw Splashes
    for (let s of this.splashes) {
      this.ctx.beginPath();
      this.ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = `rgba(210, 230, 255, ${s.alpha})`;
      this.ctx.fill();
    }
  }

  start() {
    if (this.isRunning) return;
    this.isRunning = true;
    const loop = () => {
      if (!this.isRunning) return;
      this.update();
      this.draw();
      requestAnimationFrame(loop);
    };
    loop();
  }

  stop() {
    this.isRunning = false;
  }
}

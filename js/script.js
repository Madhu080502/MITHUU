// 1. Live Ticking Counter Since October 22, 2026 (00:00:00 Local Time)
const loveStartDate = new Date("2026-10-22T00:00:00");

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const totalSecondsEl = document.getElementById("totalSeconds");

function updateLoveTimer() {
  const now = new Date();
  const diffMs = Math.max(0, now - loveStartDate);

  const totalSec = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSec / (3600 * 24));
  const hours = Math.floor((totalSec % (3600 * 24)) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;

  daysEl.textContent = String(days).padStart(2, "0");
  hoursEl.textContent = String(hours).padStart(2, "0");
  minutesEl.textContent = String(minutes).padStart(2, "0");
  secondsEl.textContent = String(seconds).padStart(2, "0");
  totalSecondsEl.textContent = totalSec.toLocaleString();
}

updateLoveTimer();
setInterval(updateLoveTimer, 1000);

// 2. Scroll Reveal Animation
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((el) => revealObserver.observe(el));

// 3. Interactive Promise Button + Heart Burst
const surpriseBtn = document.getElementById("surpriseBtn");
const promiseModal = document.getElementById("promiseModal");

surpriseBtn.addEventListener("click", () => {
  promiseModal.classList.toggle("hidden");
  burstHearts(25);
});

// 4. Floating Hearts & Glowing Particles Canvas Animation
const canvas = document.getElementById("loveCanvas");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

class HeartParticle {
  constructor(x, y, burst = false) {
    this.x = x ?? Math.random() * canvas.width;
    this.y = y ?? canvas.height + Math.random() * 100;
    this.size = Math.random() * 12 + 6;
    this.speedY = burst ? -(Math.random() * 4 + 2) : -(Math.random() * 1.2 + 0.4);
    this.speedX = burst ? (Math.random() - 0.5) * 6 : (Math.random() - 0.5) * 0.6;
    this.opacity = Math.random() * 0.6 + 0.25;
    this.color = Math.random() > 0.35 ? "#ff4d6d" : "#ffd166";
  }

  draw() {
    ctx.save();
    ctx.globalAlpha = this.opacity;
    ctx.fillStyle = this.color;
    ctx.beginPath();
    const topCurveHeight = this.size * 0.3;
    ctx.moveTo(this.x, this.y + topCurveHeight);
    ctx.bezierCurveTo(
      this.x, this.y,
      this.x - this.size / 2, this.y,
      this.x - this.size / 2, this.y + topCurveHeight
    );
    ctx.bezierCurveTo(
      this.x - this.size / 2, this.y + (this.size + topCurveHeight) / 2,
      this.x, this.y + (this.size + topCurveHeight) / 1.4,
      this.x, this.y + this.size
    );
    ctx.bezierCurveTo(
      this.x, this.y + (this.size + topCurveHeight) / 1.4,
      this.x + this.size / 2, this.y + (this.size + topCurveHeight) / 2,
      this.x + this.size / 2, this.y + topCurveHeight
    );
    ctx.bezierCurveTo(
      this.x + this.size / 2, this.y,
      this.x, this.y,
      this.x, this.y + topCurveHeight
    );
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  update() {
    this.y += this.speedY;
    this.x += this.speedX;
    if (this.y < -20) {
      this.y = canvas.height + 20;
      this.x = Math.random() * canvas.width;
    }
  }
}

for (let i = 0; i < 38; i++) {
  particles.push(new HeartParticle(Math.random() * canvas.width, Math.random() * canvas.height));
}

function burstHearts(count) {
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;
  for (let i = 0; i < count; i++) {
    particles.push(new HeartParticle(centerX, centerY, true));
  }
  if (particles.length > 90) {
    particles = particles.slice(particles.length - 90);
  }
}

function animateCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p) => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animateCanvas);
}

animateCanvas();
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

class Firework {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = canvas.height;
    this.targetY = Math.random() * canvas.height * 0.5;
    this.speed = 5;
    this.exploded = false;
    this.particles = [];
    /*this.color = hsl(${Math.random() * 360},100%,60%);*/
  }

  update() {
    if (!this.exploded) {
      this.y -= this.speed;
      if (this.y <= this.targetY) this.explode();
    } else {
      this.particles.forEach(p => p.update());
    }
  }

  draw() {
    if (!this.exploded) {
      ctx.beginPath();
      ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.fill();
    } else {
      this.particles.forEach(p => p.draw());
    }
  }

explode() {
  this.exploded = true;
  const numParticles = 60; // عدد الجزئيات
  for (let i = 0; i < numParticles; i++) {
    // angle بين 0 و 2π
    const angle = (Math.PI * 2 * i) / numParticles;

    // r تحدد شكل القلب
    const r = 8 * (1 - Math.sin(angle));

    // إحداثيات كل Particle محسوبة
    const px = this.x + r * Math.cos(angle);
    const py = this.y - r * Math.sin(angle);

    this.particles.push(new Particle(px, py, this.color));
  }
}
}

class Particle {
  constructor(x, y, color) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.life = 80;
    this.vx = (Math.random() - 0.5) * 6;
    this.vy = (Math.random() - 0.5) * 6;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.life--;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
  }
}

let fireworks = [];

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (Math.random() < 0.06) {
    fireworks.push(new Firework());
  }

  fireworks.forEach((f, i) => {
    f.update();
    f.draw();
    if (f.exploded && f.particles.every(p => p.life <= 0)) {
      fireworks.splice(i, 1);
    }
  });

  requestAnimationFrame(animate);
}

animate();
const countdownElement = document.getElementById("countdown");
const glass = document.querySelector(".glass");

// Hide glass at start
glass.style.display = "none";

let count = 3;

const countdownTimer = setInterval(() => {
  countdownElement.textContent = count;
  count--;

  if (count < 0) {
    clearInterval(countdownTimer);        // يوقف العدّ
    countdownElement.style.display = "none"; 

    // أي تأثير إضافي (مثل blink, fade, glow) يستمر ثانيتين فقط
    glass.classList.add("pre-show");       // نضيف class مؤقت
    setTimeout(() => {
      glass.classList.remove("pre-show");  // إيقاف التأثير بعد ثانيتين
      glass.style.display = "flex";        // إظهار المحتوى
      glass.classList.add("show");         // تفعيل الأنيميشن العادي
    }, 2000); // ⬅ 2000ms = ثانيتين
  }
}, 1000);
let confettiTime = Date.now();

function drawConfetti() {
  if (Date.now() - confettiTime > 4000) return;

  ctx.fillStyle = hsl("${Math.random()*360},100%,70%");
  ctx.fillRect(
    Math.random()*canvas.width,
    Math.random()*canvas.height,
    5, 5
  );
  requestAnimationFrame(drawConfetti);
}

drawConfetti();

function toggleMode() {
  document.body.classList.toggle("dark");
}

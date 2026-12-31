// ================================================================
// PORTFOLIO UPGRADED JS — Space/Dune BG + Ripple + Enhancements
// ================================================================

// ===== TYPING EFFECT (unchanged logic, kept) =====
const roles = ["CSE Student","Aspiring Developer","Builder","Full Stack Enthusiast"];
let roleIdx = 0, charIdx = 0, isDeleting = false;
const typedEl = document.getElementById("typed-text");
function typeLoop() {
  const current = roles[roleIdx];
  typedEl.textContent = isDeleting ? current.slice(0,--charIdx) : current.slice(0,++charIdx);
  let delay = isDeleting ? 60 : 100;
  if (!isDeleting && charIdx === current.length) { delay = 1600; isDeleting = true; }
  else if (isDeleting && charIdx === 0) { isDeleting = false; roleIdx = (roleIdx+1)%roles.length; delay = 300; }
  setTimeout(typeLoop, delay);
}
typeLoop();

// ===== SPACE / DUNE BACKGROUND CANVAS =====
(function() {
  const canvas = document.getElementById("bg-canvas");
  const ctx = canvas.getContext("2d");
  let W, H, stars = [], dustClouds = [], frame = 0;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resize);
  resize();

  // Stars
  for (let i = 0; i < 220; i++) {
    stars.push({
      x: Math.random() * 2, // 0..1 normalized
      y: Math.random(),
      r: Math.random() * 1.4 + 0.2,
      speed: Math.random() * 0.00012 + 0.00003,
      opacity: Math.random() * 0.6 + 0.2,
      twinkleOffset: Math.random() * Math.PI * 2
    });
  }

  // Dust / fog blobs
  for (let i = 0; i < 7; i++) {
    dustClouds.push({
      x: Math.random(),
      y: Math.random(),
      r: 180 + Math.random() * 260,
      speedX: (Math.random() - 0.5) * 0.00008,
      speedY: (Math.random() - 0.5) * 0.00004,
      hue: Math.random() > 0.5 ? 'maroon' : 'blue',
      opacity: 0.03 + Math.random() * 0.04
    });
  }

  // Parallax offset driven by mouse
  let mx = 0, my = 0;
  window.addEventListener("mousemove", e => {
    mx = (e.clientX / window.innerWidth - 0.5) * 0.012;
    my = (e.clientY / window.innerHeight - 0.5) * 0.006;
  });

  function drawFrame() {
    frame++;
    ctx.clearRect(0, 0, W, H);

    // Deep space gradient base
    const bg = ctx.createRadialGradient(W*0.5, H*0.5, 0, W*0.5, H*0.5, W*0.8);
    bg.addColorStop(0,  "#0a0010");
    bg.addColorStop(0.4,"#050008");
    bg.addColorStop(0.75,"#06000a");
    bg.addColorStop(1,  "#0a0a0a");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Fog / dust clouds
    dustClouds.forEach(d => {
      d.x += d.speedX;
      d.y += d.speedY;
      if (d.x < -0.3) d.x = 1.2;
      if (d.x >  1.2) d.x = -0.3;
      if (d.y < -0.2) d.y = 1.1;
      if (d.y >  1.1) d.y = -0.2;

      const px = (d.x + mx * 2) * W;
      const py = (d.y + my * 2) * H;
      const grad = ctx.createRadialGradient(px, py, 0, px, py, d.r);
      const col = d.hue === 'maroon'
        ? `rgba(128,0,32,${d.opacity})`
        : `rgba(0,30,80,${d.opacity})`;
      grad.addColorStop(0, col);
      grad.addColorStop(1, "transparent");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(px, py, d.r, d.r * 0.6, 0, 0, Math.PI * 2);
      ctx.fill();
    });

    // Stars with parallax + twinkle
    stars.forEach(s => {
      s.x += s.speed;
      if (s.x > 1) { s.x = 0; s.y = Math.random(); }
      const px = ((s.x + mx) % 1) * W;
      const py = ((s.y + my * 0.5) % 1) * H;
      const twinkle = 0.5 + 0.5 * Math.sin(frame * 0.02 + s.twinkleOffset);
      ctx.globalAlpha = s.opacity * (0.6 + 0.4 * twinkle);
      ctx.fillStyle = "#c8f0ff";
      ctx.beginPath();
      ctx.arc(px, py, s.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    // Subtle horizontal dune/horizon glow (maroon)
    const horizon = ctx.createLinearGradient(0, H*0.65, 0, H);
    horizon.addColorStop(0, "rgba(90,15,28,0.18)");
    horizon.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = horizon;
    ctx.fillRect(0, H*0.5, W, H*0.5);

    requestAnimationFrame(drawFrame);
  }
  drawFrame();
})();

// ===== CLICK RIPPLE — ENERGY BURST =====
(function() {
  const container = document.getElementById("ripple-container");
  const colors = ["#00f7ff","#800020","#ff4466","#00bfff"];

  document.addEventListener("click", e => {
    // Two layered ripples for depth
    [0, 80].forEach((delay, i) => {
      setTimeout(() => {
        const rip = document.createElement("div");
        rip.className = "ripple";
        const size = 120 + i * 80;
        const color = colors[Math.floor(Math.random() * colors.length)];
        rip.style.cssText = `
          left:${e.clientX}px; top:${e.clientY}px;
          width:${size}px; height:${size}px;
          border:1.5px solid ${color};
          box-shadow: 0 0 12px ${color}, inset 0 0 12px ${color}22;
        `;
        container.appendChild(rip);
        setTimeout(() => rip.remove(), 600);
      }, delay);
    });

    // Glitch flash
    document.body.style.filter = "brightness(1.12)";
    setTimeout(() => document.body.style.filter = "", 80);
  });
})();

// ===== NAVBAR SCROLL BLUR =====
const navbar = document.querySelector(".navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 30);
});

// ===== SCROLL REVEAL =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add("visible");
        const fill = entry.target.querySelector(".skill-fill");
        if (fill) fill.style.width = fill.dataset.width + "%";
      }, i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// ===== MOBILE HAMBURGER =====
const hamburger = document.getElementById("hamburger");
const navLinks  = document.querySelector(".nav-links");
hamburger.addEventListener("click", () => navLinks.classList.toggle("open"));
document.querySelectorAll(".nav-links a").forEach(l =>
  l.addEventListener("click", () => navLinks.classList.remove("open"))
);

// ===== NAV HIGHLIGHT ON SCROLL =====
const sections   = document.querySelectorAll("section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");
window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 100) current = s.id; });
  navAnchors.forEach(a => {
    a.style.color = a.getAttribute("href") === "#" + current ? "var(--neon)" : "";
  });
});

// ===== PROJECT CARD — SUBTLE 3D TILT =====
document.querySelectorAll(".project-card").forEach(card => {
  card.addEventListener("mousemove", e => {
    const r = card.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width  - 0.5) * 10;
    const y = ((e.clientY - r.top)  / r.height - 0.5) * -10;
    card.style.transform = `translateY(-10px) rotateX(${y}deg) rotateY(${x}deg) scale(1.02)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

// ===== PARTICLES (lightweight, low-opacity stars floating up) =====
(function() {
  const c = document.getElementById("particles");
  if (!c) return;
  function spawn() {
    const p = document.createElement("div");
    p.className = "particle";
    const dur = 7 + Math.random() * 9;
    p.style.cssText = `
      left:${Math.random()*100}%;
      bottom:0;
      opacity:0;
      animation-duration:${dur}s;
      animation-delay:${Math.random()*4}s;
      background: ${Math.random() > 0.7 ? '#800020' : '#00f7ff'};
    `;
    c.appendChild(p);
    setTimeout(() => p.remove(), (dur + 4) * 1000);
  }
  for (let i = 0; i < 30; i++) spawn();
  setInterval(spawn, 1000);
})();
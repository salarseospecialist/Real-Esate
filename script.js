const tabs = document.querySelectorAll(".tab-btn");
const contents = document.querySelectorAll(".tab-content");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    contents.forEach((c) => c.classList.remove("active"));

    tab.classList.add("active");
    document.getElementById(tab.dataset.tab).classList.add("active");
  });
});
/* ===============================
   ⌨️ SMOOTH TYPING + RANDOM COLORS
================================ */

const words = [
  "Real Estate Marketing",
  "Lead Generation",
  "Property Inquiries",
  "Fast Follow-Ups",
  "Growth Systems",
];

const colors = [
  "#ff004f",
  "#00ffcc",
  "#ffa500",
  "#00ff00",
  "#1e90ff",
  "#ff69b4",
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typingText = document.getElementById("typing-text");

function getRandomColor() {
  return colors[Math.floor(Math.random() * colors.length)];
}

let currentColor = getRandomColor();

function typeEffect() {
  const currentWord = words[wordIndex];
  typingText.style.color = currentColor;

  if (!isDeleting) {
    typingText.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentWord.length) {
      setTimeout(() => (isDeleting = true), 1600); // pause
    }
  } else {
    typingText.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      currentColor = getRandomColor(); // NEW COLOR EVERY LOOP
    }
  }

  const isMobile = window.innerWidth <= 768;

  setTimeout(
    typeEffect,
    isDeleting ? (isMobile ? 80 : 100) : isMobile ? 120 : 150
  );
}

typeEffect();
/* ===============================
   🎥 SCROLL REVEAL LOGIC
================================ */

const reveals = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },
  {
    threshold: 0.15,
  }
);

reveals.forEach((reveal) => {
  revealObserver.observe(reveal);
});
/* ===============================
   📱 MOBILE MENU TOGGLE 
================================ */

const menuIcon = document.getElementById("menu-icon");
const navMenu = document.getElementById("nav-links");

menuIcon.addEventListener("click", () => {
  navMenu.classList.toggle("show");
});

/* ✅ CLOSE MENU AFTER CLICK */
document.querySelectorAll("#nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("show");
  });
});

/* ===============================
   🧠 CONTINUOUS GREEN LINE PATTERNS
================================ */

const canvas = document.getElementById("pattern-canvas");
const ctx = canvas.getContext("2d");

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

let t = 0;

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.lineWidth = 1;
  ctx.strokeStyle = "rgba(0, 255, 120, 0.35)";
  ctx.shadowColor = "rgba(0, 255, 120, 0.6)";
  ctx.shadowBlur = 10;

  const spacing = 40;

  for (let y = 0; y < canvas.height; y += spacing) {
    ctx.beginPath();
    for (let x = 0; x < canvas.width; x += spacing) {
      const offset = Math.sin(x * 0.01 + t) * 15 + Math.cos(y * 0.01 + t) * 15;

      ctx.lineTo(x + offset, y - offset);
    }
    ctx.stroke();
  }

  t += 0.005;
  requestAnimationFrame(draw);
}

draw();

const pages = ["qrPage", "questionPage", "giftPage", "letterPage", "photoPage", "promisePage", "flowerPage"];
const params = new URLSearchParams(location.search);
const isGiftLink = params.get("gift") === "1";

function showPage(id) {
  pages.forEach(page => document.getElementById(page).classList.toggle("hidden", page !== id));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

if (isGiftLink) {
  showPage("questionPage");
  // Attempt autoplay on QR arrival. Browsers may block unmuted playback
  // until the visitor interacts with the page; we handle that fallback below.
  window.addEventListener("load", () => {
    musicAutoplayAttempt();
  });
} else {
  showPage("qrPage");
}

// QR points to the published site with ?gift=1.
// The QR can only be scanned from another phone after you host this folder online.
const giftURL = new URL(location.href);
giftURL.search = "?gift=1";
giftURL.hash = "";
if (window.QRCode) {
  new QRCode(document.getElementById("qrcode"), {
    text: giftURL.toString(), width: 200, height: 200,
    colorDark: "#b83e70", colorLight: "#ffffff",
    correctLevel: QRCode.CorrectLevel.H
  });
} else {
  document.getElementById("qrcode").textContent = "Connect to the internet to load the QR generator.";
}

document.getElementById("previewButton").addEventListener("click", () => showPage("questionPage"));
document.getElementById("yesButton").addEventListener("click", () => showPage("giftPage"));

const noButton = document.getElementById("noButton");
const noMessage = document.getElementById("noMessage");
let noCount = 0;
noButton.addEventListener("click", () => {
  const replies = ["Are you sure? 🥺", "I made it just for you!", "One little peek? 💗", "Pretty please? 🌷"];
  noMessage.textContent = replies[Math.min(noCount, replies.length - 1)];
  noCount++;
  noButton.style.transform = `translate(${Math.random() * 36 - 18}px, ${Math.random() * 18 - 9}px)`;
});

document.querySelectorAll("[data-open]").forEach(button => {
  button.addEventListener("click", () => showPage(button.dataset.open));
});
document.querySelectorAll("[data-back]").forEach(button => {
  button.addEventListener("click", () => showPage(button.dataset.back));
});

// Try to start music immediately when the QR landing page loads.
// Browsers may block this autoplay attempt; if blocked, the visitor can tap the
// music button on the gift page to start it.
const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");
const musicStatus = document.getElementById("musicStatus");

async function musicAutoplayAttempt() {
  try {
    await music.play();
    musicButton.textContent = "♫ Pause Pahintulot";
    musicStatus.textContent = "Pahintulot — Shirebound is playing ♡";
  } catch (e) {
    musicStatus.textContent = "If autoplay is blocked, tap anywhere on the page once to start Pahintulot ♡";
    // Try again after the visitor's first touch/click/keypress.
    const startAfterGesture = async () => {
      try {
        await music.play();
        musicButton.textContent = "♫ Pause Pahintulot";
        musicStatus.textContent = "Pahintulot — Shirebound is playing ♡";
      } catch (_) {}
      window.removeEventListener("pointerdown", startAfterGesture);
      window.removeEventListener("keydown", startAfterGesture);
    };
    window.addEventListener("pointerdown", startAfterGesture, { once: true });
    window.addEventListener("keydown", startAfterGesture, { once: true });
  }
}

musicButton.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicButton.textContent = "♫ Pause music";
      musicStatus.textContent = "Now playing ♡";
    } catch (e) {
      musicStatus.textContent = "Add music.mp3 to this folder, then try again.";
    }
  } else {
    music.pause();
    musicButton.textContent = "♫ Play our song";
    musicStatus.textContent = "Music paused";
  }
});

// Soft pink fireworks / sparkling particles behind the content.
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
let particles = [], W = 0, H = 0;
function resize() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight;
  canvas.width = W * dpr; canvas.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
addEventListener("resize", resize); resize();

function burst(x, y) {
  const colors = ["#fff", "#ff83ad", "#ffc4d7", "#e99ac2", "#f6d5a8"];
  for (let i = 0; i < 38; i++) {
    const a = Math.PI * 2 * i / 38;
    const speed = .6 + Math.random() * 2.2;
    particles.push({
      x, y, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed,
      life: 45 + Math.random() * 30, color: colors[Math.floor(Math.random() * colors.length)],
      size: 1 + Math.random() * 2
    });
  }
}
let last = 0;
function animate(time) {
  ctx.clearRect(0, 0, W, H);
  if (time - last > 1350) {
    burst(35 + Math.random() * (W - 70), 35 + Math.random() * H * .55);
    last = time;
  }
  particles = particles.filter(p => p.life > 0);
  particles.forEach(p => {
    p.x += p.vx; p.y += p.vy; p.vy += .012; p.life--;
    ctx.globalAlpha = Math.max(0, p.life / 75);
    ctx.fillStyle = p.color;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
  });
  ctx.globalAlpha = 1;
  requestAnimationFrame(animate);
}
requestAnimationFrame(animate);


const screens = [
  "boot",
  "countdown",
  "birthday",
  "cake",
  "memories",
  "letter",
  "heart"
];

function showScreen(id) {
  screens.forEach(screen => {
    document.getElementById(screen)
      .classList.add("hidden");
  });

  document.getElementById(id)
    .classList.remove("hidden");

  window.scrollTo(0, 0);
}

// LOADING ANIMATION

let progress = 0;

const loader = setInterval(() => {
  progress++;

  document.getElementById("progress")
    .style.width = progress + "%";

  document.getElementById("loadingText")
    .innerText = progress + "%";

  if (progress >= 100) {
    clearInterval(loader);
    startCountdown();
  }
}, 35);


// COUNTDOWN

function startCountdown() {
  showScreen("countdown");

  let number = 3;

  const timer = setInterval(() => {
    number--;

    if (number > 0) {
      document.getElementById("number")
        .innerText = number;
    } else {
      clearInterval(timer);
      showScreen("birthday");
    }
  }, 1000);
}


// PAGE NAVIGATION

function showCake() {
  showScreen("cake");
}

function showMemories() {
  showScreen("memories");
}

function showLetter() {
  showScreen("letter");
}

function showHeart() {
  showScreen("heart");
}


// MUSIC

let musicOn = false;

function toggleMusic() {
  const music = document.getElementById("music");
  const button = document.getElementById("musicToggle");

  if (!musicOn) {
    music.play().then(() => {
      musicOn = true;
      button.innerText = "♫ MUSIC ON";
    }).catch(() => {
      alert("Please check your music file!");
    });
  } else {
    music.pause();
    musicOn = false;
    button.innerText = "♫ MUSIC OFF";
  }
}


// MATRIX DIGITAL RAIN

const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

const chars = "01 VEANEISHA WIJAYADI ♥ {} <> / *";
let drops = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const columns = Math.floor(canvas.width / 17);

  drops = Array(columns).fill(1);
}

function drawMatrix() {
  ctx.fillStyle = "rgba(5, 5, 10, 0.12)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#ff65b4";
  ctx.font = "15px monospace";

  drops.forEach((y, i) => {
    const char = chars[
      Math.floor(Math.random() * chars.length)
    ];

    ctx.fillText(char, i * 17, y * 17);

    if (y * 17 > canvas.height && Math.random() > 0.97) {
      drops[i] = 0;
    }

    drops[i]++;
  });
}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();

setInterval(drawMatrix, 55);

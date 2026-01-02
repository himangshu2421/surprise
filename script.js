/* ================= ENTER SITE (Landing → Main) ================= */

function enterSite() {
  const music = document.getElementById("bg-music");
  music.volume = 0.15;
  music.play();

  const landing = document.getElementById("landing");
  const mainSite = document.getElementById("main-site");

  // Fade out landing
  landing.classList.add("fade-out");

  setTimeout(() => {
    landing.style.display = "none";

    // Show main site
    mainSite.classList.remove("hidden");
    mainSite.classList.add("fade-in");

    window.scrollTo(0, 0);

    // Start typing letter AFTER main site appears
    typeLetter();
  }, 1000);
}

/* ================= GIFT BOX ================= */

function openGift() {
  // Show text
  document.getElementById("gift-text").classList.remove("hidden");

  // Show video
  const video = document.getElementById("gift-video");
  video.classList.remove("hidden");

  // Play video automatically
  video.play();
}

/* ================= TYPEWRITER LETTER ================= */

const letterText = `
Dear Apsu,

On your birthday, I just want you to know this —

You matter.
You are loved.
And your presence makes life softer.

Thank you for being exactly who you are.

Happy Birthday,
my favorite person 🌷
`;

let index = 0;

function typeLetter() {
  const letterElement = document.getElementById("letter");

  // Prevent re-typing if already typed
  if (letterElement.innerHTML.length > 0) return;

  function typing() {
    if (index < letterText.length) {
      letterElement.innerHTML += letterText.charAt(index);
      index++;
      setTimeout(typing, 50);
    }
  }

  typing();
}
function showStory() {
  const images = document.querySelectorAll(".story-img");

  images.forEach((img, index) => {
    setTimeout(() => {
      img.classList.remove("hidden");
      img.classList.add("show");
    }, index * 700); // one-by-one delay
  });
}
// Scroll reveal animation
const memoryItems = document.querySelectorAll(".memory-item");

function revealOnScroll() {
  const triggerBottom = window.innerHeight * 0.85;

  memoryItems.forEach(item => {
    const itemTop = item.getBoundingClientRect().top;

    if (itemTop < triggerBottom) {
      item.classList.add("show");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll(); // run once on load
// Floating hearts
const heartsContainer = document.querySelector(".hearts");

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = 6 + Math.random() * 4 + "s";
  heart.style.opacity = Math.random();

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 10000);
}

setInterval(createHeart, 700);
const music = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-btn");

function toggleMusic() {
  if (music.paused) {
    music.volume = 0.15;
    music.play();
    musicBtn.textContent = "🔊";
  } else {
    music.pause();
    musicBtn.textContent = "🔇";
  }
}

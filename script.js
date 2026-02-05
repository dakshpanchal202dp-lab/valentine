const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

const funnyTexts = [
  "Nice try Ladakvayi 😌",
  "Wrong answer sweetheart 💕",
  "You can’t say no Jaan 😏",
  "Try again Bachchaa 🥹",
  "Still not happening 😁",
  'Just say "Yes" my bachchaa 😘❤️',
  "You love me too much 😎"
];

if (noBtn) {
  noBtn.addEventListener("mouseover", () => {
    noBtn.style.position = "absolute";
    noBtn.style.left = Math.random() * (window.innerWidth - 150) + "px";
    noBtn.style.top = Math.random() * (window.innerHeight - 80) + "px";
    noBtn.innerText = funnyTexts[Math.floor(Math.random() * funnyTexts.length)];
  });
}

if (yesBtn) {
  yesBtn.addEventListener("click", () => {
    document.getElementById("confetti").classList.remove("hidden");
    setTimeout(() => {
      window.location.href = "love.html";
    }, 1500);
  });
}

const text = "Will you be my Valentine, My Bachchaa? 🌹💖";
let i = 0;

function typeEffect() {
  const el = document.getElementById("typing");
  if (!el) return;
  if (i < text.length) {
    el.innerHTML += text.charAt(i++);
    setTimeout(typeEffect, 80);
  }
}

window.addEventListener("load", typeEffect);

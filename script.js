let screens = ["story","reels","chat","final"];
let current = 0;

// STORY AUTO
setTimeout(() => switchScreen(), 4000);

// SWITCH SCREEN
function switchScreen() {
  document.getElementById(screens[current]).classList.remove("active");
  current++;

  if (current >= screens.length) return;

  document.getElementById(screens[current]).classList.add("active");

  if (screens[current] === "reels") startReels();
}

// REELS
let reels = document.querySelectorAll(".reel");
let r = 0;
let reelInterval;

function startReels() {
  reelInterval = setInterval(() => {
    reels[r].classList.remove("active");
    r++;

    if (r >= reels.length) {
      clearInterval(reelInterval);
      switchScreen();
      startChat();
      return;
    }

    reels[r].classList.add("active");
  }, 2500);
}

// CHAT
let msgs = [
"Hey 🙂",
"Aaj tumhara birthday hai 🎂",
"Socha simple wish na karu…",
"Tum genuinely ek achhi person ho ✨",
"Stay happy always 😊"
];

function startChat() {
  let box = document.getElementById("chatBox");
  let i = 0;

  function send() {
    if (i >= msgs.length) {
      setTimeout(switchScreen, 2000);
      return;
    }

    let div = document.createElement("div");
    div.className = "msg";
    box.appendChild(div);

    let text = msgs[i];
    let j = 0;

    function type() {
      if (j < text.length) {
        div.innerHTML += text[j];
        j++;
        setTimeout(type, 30);
      }
    }

    type();
    i++;
    setTimeout(send, 1500);
  }

  send();
}

// SURPRISES
let step = 0;

let surprises = [
"Aaj ka din sirf ek birthday nahi hai… ye ek special insaan ka din hai 🎂✨",
"Tum un logon me se ho jo bina show-off ke bhi special lagte hain 😊",
"Aaj ke time me real rehna hi sabse badi baat hai 💯",
"Tumhari simplicity hi tumhe alag banati hai 🌸",
"Har kisi ke paas aise genuine log nahi hote ✨",
"Tumhari presence hi kaafi hoti hai vibe change karne ke liye 😊",
"Stay exactly the way you are ✨",
"Aaj ka din tumhare liye hai… enjoy it fully 🎉",
"Apni smile kabhi lose mat karna 😊",
"Happy Birthday 🎂✨ – Rotru Don 💗"
];

function nextSurprise() {
  let text = document.getElementById("surpriseText");

  if (step < surprises.length) {
    text.innerText = surprises[step];
    step++;
  }

  if (step === surprises.length) {
    startConfetti();
  }
}

// CONFETTI
function startConfetti() {
  let canvas = document.getElementById("confetti");
  let ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  let pieces = Array.from({length:80}).map(() => ({
    x: Math.random()*canvas.width,
    y: Math.random()*canvas.height,
    r: Math.random()*5
  }));

  function draw() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    pieces.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle="white";
      ctx.fill();

      p.y += 2;
      if(p.y > canvas.height) p.y = 0;
    });
  }

  setInterval(draw, 20);
}
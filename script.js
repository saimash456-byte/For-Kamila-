
/* =====================================
   MAGICAL BACKGROUND STARS
===================================== */

const stars = document.getElementById("stars");

for (let i = 0; i < 65; i++) {

  const star = document.createElement("span");

  star.className = "star";
  star.innerHTML = "✦";

  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";

  star.style.fontSize =
    (Math.random() * 15 + 7) + "px";

  star.style.animationDelay =
    Math.random() * 3 + "s";

  stars.appendChild(star);
}


/* =====================================
   SCREEN NAVIGATION
===================================== */

function goTo(id) {

  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  document.getElementById(id).classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}

function startMagic() {

  goTo("gifts");
  confetti(25);

}


/* =====================================
   GIFT CHALLENGES
===================================== */

const giftChallenges = [

  {
    title: "🏆 The Drama Queen Award",

    question:
      "Kamila, what is your official job title?",

    options: [
      "CEO of Drama 😂",
      "Minister of Innocence 😇",
      "Professional Mood Changer 🤣"
    ],

    reactions: [
      "CEO? Finally, a position that matches your qualifications! 😂",

      "Minister of Innocence? We need an independent investigation! 😭",

      "Mood changer? Now THAT sounds about right! 🤣"
    ]
  },

  {
    title: "⚡ The Friendship Superpower",

    question:
      "Choose your strongest superpower!",

    options: [
      "Always being right 🙄",
      "Making innocent faces 😇",
      "Making people laugh ❤️"
    ],

    reactions: [
      "Even Google cannot change your mind once you've decided you're right! 😂",

      "Oscar-winning innocent expressions! Give this girl an award! 🏆",

      "This one is actually true. Your smile is a beautiful gift! ❤️"
    ]
  },

  {
    title: "👑 The Royal Birthday Reward",

    question:
      "Ready to claim your royal birthday crown?",

    options: [
      "CLAIM MY CROWN! 👑"
    ],

    reactions: [
      "CONGRATULATIONS! You are officially the Queen of the Day! Eat cake, accept compliments and forget all responsibilities! 🎂👑"
    ]
  }

];

let openedGifts = [false, false, false];


function openGift(index) {

  if (openedGifts[index]) {

    showToast("Madam, ye mission already complete hai! 😂");
    return;

  }

  const challenge = document.getElementById("giftChallenge");

  const data = giftChallenges[index];

  challenge.classList.remove("hidden");

  document.getElementById("challengeTitle").innerHTML =
    data.title;

  document.getElementById("challengeQuestion").innerHTML =
    data.question;

  document.getElementById("giftMessage").innerHTML = "";

  const options =
    document.getElementById("challengeOptions");

  options.innerHTML = "";

  data.options.forEach((option, i) => {

    const btn = document.createElement("button");

    btn.className = "main-btn";
    btn.textContent = option;

    btn.onclick = () => completeGift(index, i);

    options.appendChild(btn);

  });

  challenge.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });

}


function completeGift(index, optionIndex) {

  if (openedGifts[index]) return;

  openedGifts[index] = true;

  document.getElementById("gift" + index).innerHTML =
    ["🏆", "⚡", "👑"][index];

  document.getElementById("giftStatus" + index).innerHTML =
    "Completed ✓";

  const data = giftChallenges[index];

  document.getElementById("giftMessage").innerHTML =
    data.reactions[optionIndex];

  document.getElementById("challengeOptions").innerHTML = "";

  confetti(index === 2 ? 100 : 35);

  if (openedGifts.every(Boolean)) {

    document.getElementById("giftMessage").innerHTML +=
      "<br><br>All three missions completed! You officially deserve a birthday celebration! 🎉";

    document.getElementById("giftNext").classList.remove("hidden");

  }

}


/* =====================================
   INNOCENCE TEST
===================================== */

function innocenceAnswer(answer) {

  const message =
    document.getElementById("innocenceMessage");

  if (answer === 0) {

    message.innerHTML =
      "HAHAHA! Nice try, Kamila! The evidence says otherwise! 😂";

  } else {

    message.innerHTML =
      "Obviously! Who are we to argue with the birthday queen? 👑🤣";

  }

  document.getElementById("innocenceNext")
    .classList.remove("hidden");

  confetti(20);

}


/* =====================================
   ROASTING ZONE
===================================== */

const roasts = [

  "Kamila is the kind of girl who says 'I'm not angry'... and then makes you regret asking! 😂",

  "Her innocence is so legendary that even the evidence refuses to speak against her! 😇",

  "She doesn't need a notification to create drama. Drama finds her automatically! 🤣",

  "A little attitude, a lot of nakhray, unlimited expressions... and still somehow everyone's favourite! 😂",

  "If overthinking was an Olympic sport, Kamila would return home with a lifetime achievement award! 🏅",

  "Breaking News: A girl named Kamila has once again won an argument she started herself! 🚨",

  "Once known as Heroine G, Shizuka and Kami... different names, same unlimited personality! 😭",

  "She deserves a special award for making even a simple conversation feel like a whole movie! 🎬",

  "Kamila's confidence: 100%. Her innocence: Under investigation. Her friendship value: Priceless! ❤️",

  "Okay, enough roasting. Behind all those nakhray is a genuinely special person. Don't let it go to your head! 😂❤️"

];

let roastIndex = 0;

function nextRoast() {

  roastIndex = (roastIndex + 1) % roasts.length;

  const box = document.getElementById("roastText");

  box.style.opacity = 0;

  setTimeout(() => {

    box.innerHTML = roasts[roastIndex];

    box.style.opacity = 1;

  }, 250);

}


/* =====================================
   BIRTHDAY CAKE
===================================== */

function blowCandles() {

  document.querySelectorAll(".candle").forEach(candle => {

    candle.classList.add("off");

  });

  document.getElementById("blowButton")
    .classList.add("hidden");

  document.getElementById("cakeMessage").innerHTML =
    "Yayyyy! 🎉 Your candles are gone! May all your beautiful wishes come true! ❤️";

  document.getElementById("cakeNext")
    .classList.remove("hidden");

  confetti(120);

}


/* =====================================
   FRIENDSHIP LETTER
===================================== */

function openLetter() {

  const envelope =
    document.getElementById("envelope");

  if (envelope.classList.contains("opened")) return;

  envelope.classList.add("opened");

  setTimeout(() => {

    envelope.classList.add("hidden");

    document.getElementById("letterContent")
      .classList.remove("hidden");

    document.getElementById("letterNext")
      .classList.remove("hidden");

    confetti(30);

  }, 900);

}


/* =====================================
   FINAL CELEBRATION
===================================== */

function celebrateAgain() {

  confetti(150);

  showToast("Happy Birthday, Kamila! ❤️🎂");

}


/* =====================================
   CONFETTI GENERATOR
===================================== */

function confetti(amount) {

  const emojis = [
    "🎉",
    "💗",
    "✨",
    "🌸",
    "🎊",
    "💜"
  ];

  for (let i = 0; i < amount; i++) {

    const piece = document.createElement("div");

    piece.className = "confetti";

    piece.innerHTML =
      emojis[Math.floor(Math.random() * emojis.length)];

    piece.style.left =
      Math.random() * 100 + "vw";

    piece.style.fontSize =
      (Math.random() * 18 + 12) + "px";

    piece.style.animationDuration =
      (Math.random() * 2 + 2) + "s";

    document.body.appendChild(piece);

    setTimeout(() => {
      piece.remove();
    }, 4500);

  }

}


/* =====================================
   TOAST MESSAGE
===================================== */

function showToast(message) {

  const toast = document.getElementById("toast");

  toast.innerHTML = message;

  toast.style.display = "block";

  setTimeout(() => {

    toast.style.display = "none";

  }, 2500);

}


/* =====================================
   BACKGROUND MUSIC
===================================== */

let audioContext = null;
let musicTimer = null;
let musicOn = false;
let noteIndex = 0;

const melody = [

  523.25,
  659.25,
  783.99,
  659.25,

  587.33,
  698.46,
  880,
  698.46,

  523.25,
  659.25,
  783.99,
  1046.50,

  783.99,
  659.25,
  587.33,
  523.25

];


function playNote() {

  if (!musicOn || !audioContext) return;

  const oscillator =
    audioContext.createOscillator();

  const gain =
    audioContext.createGain();

  oscillator.type = "sine";

  oscillator.frequency.value =
    melody[noteIndex % melody.length];

  gain.gain.setValueAtTime(
    0.0001,
    audioContext.currentTime
  );

  gain.gain.exponentialRampToValueAtTime(
    0.045,
    audioContext.currentTime + 0.08
  );

  gain.gain.exponentialRampToValueAtTime(
    0.0001,
    audioContext.currentTime + 0.55
  );

  oscillator.connect(gain);

  gain.connect(audioContext.destination);

  oscillator.start();

  oscillator.stop(
    audioContext.currentTime + 0.6
  );

  noteIndex++;

}


async function toggleMusic() {

  const button =
    document.getElementById("musicControl");

  if (!audioContext) {

    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) {

      showToast("Music is not supported in this browser.");

      return;

    }

    audioContext = new AudioContextClass();

  }

  if (audioContext.state === "suspended") {

    await audioContext.resume();

  }

  musicOn = !musicOn;

  if (musicOn) {

    playNote();

    musicTimer = setInterval(playNote, 650);

    button.innerHTML = "♫ Music: ON";

  } else {

    clearInterval(musicTimer);

    button.innerHTML = "♫ Music: OFF";

  }

}


document.getElementById("musicControl")
  .addEventListener("click", toggleMusic);

const chapters = {
  origin: {
    kicker: "Chapter 01",
    title: "Bluecat escaped the Airlearn lesson loop.",
    body:
      "Bluecat belongs to Airlearn: the fun side of learning. He watched the world treat lessons like chores, streaks like handcuffs, and reminders like threats. So he slipped into the timeline and started hijacking boring lessons in public.",
  },
  enemy: {
    kicker: "Chapter 02",
    title: "The Green Owl runs on guilt loops.",
    body:
      "The Green Owl is the Duolingo-style rival: strict reminders, streak pressure, and tidy little drills. Bluecat sees that as boring energy. He would rather roast the lesson, fix the answer, and keep you moving.",
  },
  method: {
    kicker: "Chapter 03",
    title: "Every lesson becomes a shareable hijack.",
    body:
      "Vocabulary turns into reply raids. Grammar turns into punchlines. Mistakes become comeback fuel. Bluecat keeps the lesson useful, then wraps it in chaos people actually want to repeat.",
  },
  cult: {
    kicker: "Chapter 04",
    title: "The classroom becomes the whole community.",
    body:
      "Holders are not passive students. They are co-conspirators posting flashcards, remixing streak guilt, and pushing Bluecat into every timeline where boredom still has market share.",
  },
};

const broadcasts = [
  "No guilt. No boring streak prison. Learn, laugh, level up.",
  "The Green Owl counts your streak. Bluecat counts your comeback.",
  "If the lesson is boring, hijack the delivery.",
  "Airlearn side: fun first, savage second, progress always.",
  "Missed a word? Good. Now it has lore.",
  "Bluecat does not haunt you. He drags you up a level.",
];

const hijackLines = [
  {
    owl: "You missed your streak. Do better tomorrow.",
    bluecat: "Missed a day? Good. Now the comeback has lore.",
    fun: 42,
    damage: 18,
  },
  {
    owl: "Practice now or your progress is in danger.",
    bluecat: "Progress is not scared. Hit one lesson and keep moving.",
    fun: 57,
    damage: 24,
  },
  {
    owl: "Repeat this phrase until it feels correct.",
    bluecat: "Say it once, meme it twice, remember it forever.",
    fun: 64,
    damage: 31,
  },
  {
    owl: "Your streak needs attention.",
    bluecat: "Your comeback needs a soundtrack. Run the lesson.",
    fun: 71,
    damage: 36,
  },
  {
    owl: "Incorrect. Try again.",
    bluecat: "Wrong answer, right direction. Fix it and flex the level-up.",
    fun: 83,
    damage: 44,
  },
];

const lessons = [
  {
    prompt: 'The Green Owl says: "Miss one day and you are finished."',
    answers: [
      { text: "Bluecat says: rest, return, then raid twice as loud.", correct: true },
      { text: "Apologize to the owl and delete the timeline.", correct: false },
      { text: "Study in silence forever.", correct: false },
    ],
  },
  {
    prompt: "Bluecat finds a boring vocabulary drill. What happens next?",
    answers: [
      { text: "He turns the word into a meme people can remember.", correct: true },
      { text: "He makes the lesson longer and more polite.", correct: false },
      { text: "He asks the Green Owl for permission.", correct: false },
    ],
  },
  {
    prompt: "Airlearn Bluecat sees a Duolingo-style streak flex. What does he post?",
    answers: [
      { text: "Cool streak. Now say something useful without sweating.", correct: true },
      { text: "Please respect all notification mascots equally.", correct: false },
      { text: "Delete the app and never learn again.", correct: false },
    ],
  },
  {
    prompt: "Translate this market emotion: bored lesson app energy.",
    answers: [
      { text: "A chart with no mascot crimes.", correct: false },
      { text: "Duolingo-style owl prison-core.", correct: true },
      { text: "Perfectly normal and bullish.", correct: false },
    ],
  },
  {
    prompt: "Choose the official Bluecat learning method.",
    answers: [
      { text: "Read the textbook, fear the bell.", correct: false },
      { text: "Turn confusion into a meme, then level up.", correct: true },
      { text: "Let notifications decide your self-worth.", correct: false },
    ],
  },
  {
    prompt: "The Green Owl wants fear. What does Bluecat use instead?",
    answers: [
      { text: "Jokes, quick wins, and a reason to try again.", correct: true },
      { text: "A louder notification and a disappointed stare.", correct: false },
      { text: "A 40-page terms update.", correct: false },
    ],
  },
  {
    prompt: "The timeline asks what AIRLEARN is.",
    answers: [
      { text: "Airlearn's Bluecat going against the Green Owl on Solana.", correct: true },
      { text: "A quiet productivity dashboard.", correct: false },
      { text: "A spreadsheet wearing a hat.", correct: false },
    ],
  },
  {
    prompt: "Pick the most Bluecat answer to failure.",
    answers: [
      { text: "You missed it. Good. Now the comeback has lore.", correct: true },
      { text: "You missed it. The owl is disappointed forever.", correct: false },
      { text: "You missed it. Stop posting and become normal.", correct: false },
    ],
  },
];

let lessonIndex = 0;
let chaos = 24;
let hijacks = 12404;

const chapterButtons = document.querySelectorAll(".chapter-tab");
const chapterKicker = document.querySelector("#chapterKicker");
const chapterTitle = document.querySelector("#chapterTitle");
const chapterBody = document.querySelector("#chapterBody");
const answers = document.querySelector("#answers");
const lessonPrompt = document.querySelector("#lessonPrompt");
const lessonNumber = document.querySelector("#lessonNumber");
const chaosValue = document.querySelector("#chaosValue");
const chaosBar = document.querySelector("#chaosBar");
const chaosCopy = document.querySelector("#chaosCopy");
const consoleState = document.querySelector("#consoleState");
const owlPressure = document.querySelector("#owlPressure");
const hijackCount = document.querySelector("#hijackCount");
const xpCount = document.querySelector("#xpCount");
const vibeText = document.querySelector("#vibeText");
const moodText = document.querySelector("#moodText");
const classroomStatus = document.querySelector("#classroomStatus");
const feedList = document.querySelector("#feedList");
const cursorGlow = document.querySelector(".cursor-glow");
const broadcastText = document.querySelector("#broadcastText");
const owlLine = document.querySelector("#owlLine");
const bluecatLine = document.querySelector("#bluecatLine");
const machineStep = document.querySelector("#machineStep");
const machineMode = document.querySelector("#machineMode");
const funGain = document.querySelector("#funGain");
const owlDamage = document.querySelector("#owlDamage");
let hijackLineIndex = 0;

function renderChapter(key) {
  const chapter = chapters[key];
  chapterKicker.textContent = chapter.kicker;
  chapterTitle.textContent = chapter.title;
  chapterBody.textContent = chapter.body;
  chapterButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.chapter === key);
  });
}

function renderLesson() {
  const lesson = lessons[lessonIndex];
  lessonPrompt.textContent = lesson.prompt;
  lessonNumber.textContent = `Lesson ${lessonIndex + 1} / ${lessons.length}`;
  answers.innerHTML = "";

  lesson.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = answer.text;
    button.addEventListener("click", () => handleAnswer(button, answer.correct));
    answers.append(button);
  });
}

function handleAnswer(button, isCorrect) {
  const allButtons = answers.querySelectorAll("button");
  allButtons.forEach((item) => {
    item.disabled = true;
    const matchingAnswer = lessons[lessonIndex].answers.find(
      (answer) => answer.text === item.textContent,
    );
    item.classList.toggle("correct", matchingAnswer?.correct);
  });

  if (isCorrect) {
    chaos = Math.min(100, chaos + 17);
    hijacks += Math.floor(200 + Math.random() * 900);
    consoleState.textContent = "Hijack successful";
    addFeed("Correct. Airlearn Bluecat pushed the Green Owl back.");
  } else {
    chaos = Math.max(8, chaos - 9);
    button.classList.add("wrong");
    consoleState.textContent = "Owl interference";
    addFeed("Wrong. The Green Owl sent another strict reminder.");
  }

  updateChaos();
  window.setTimeout(() => {
    lessonIndex = (lessonIndex + 1) % lessons.length;
    consoleState.textContent = "Pick a reply";
    renderLesson();
  }, 950);
}

function updateChaos() {
  chaosValue.textContent = `${chaos}%`;
  chaosBar.style.width = `${chaos}%`;
  owlPressure.textContent = `${Math.max(0, 97 - chaos)}%`;
  hijackCount.textContent = hijacks.toLocaleString("en-US");
  xpCount.textContent = `+${(8.8 + chaos / 19).toFixed(1)}M`;

  if (chaos > 80) {
    chaosCopy.textContent = "Full classroom breach. Bluecat is teaching through memes now.";
    vibeText.textContent = "Berserk";
    moodText.textContent = "Untouchable";
    classroomStatus.textContent = "Fully hijacked";
  } else if (chaos > 45) {
    chaosCopy.textContent = "The lesson screen is glitching. Green Owl control is fading.";
    vibeText.textContent = "Loud";
    moodText.textContent = "Savage Helpful";
    classroomStatus.textContent = "Mostly hijacked";
  } else {
    chaosCopy.textContent =
      "Bluecat is warming up. The lesson app still looks normal, which is suspicious.";
    vibeText.textContent = "Unhinged";
    moodText.textContent = "Chaotic Good";
    classroomStatus.textContent = "Half hijacked";
  }
}

function addFeed(message) {
  const item = document.createElement("li");
  const seconds = String(Math.floor(performance.now() / 1000) % 60).padStart(2, "0");
  item.textContent = `[00:${seconds}] ${message}`;
  feedList.prepend(item);
}

chapterButtons.forEach((button) => {
  button.addEventListener("click", () => renderChapter(button.dataset.chapter));
});

document.querySelector("#randomLesson").addEventListener("click", () => {
  lessonIndex = Math.floor(Math.random() * lessons.length);
  chaos = Math.min(100, chaos + 6);
    consoleState.textContent = "New lesson loaded";
  addFeed("Bluecat shuffled the curriculum without permission.");
  updateChaos();
  renderLesson();
});

document.querySelector("#newBroadcast").addEventListener("click", () => {
  const current = broadcastText.textContent;
  const nextLines = broadcasts.filter((line) => line !== current);
  broadcastText.textContent = nextLines[Math.floor(Math.random() * nextLines.length)];
  chaos = Math.min(100, chaos + 4);
  addFeed("Bluecat dropped a new line for the Airlearn side.");
  updateChaos();
});

document.querySelector("#hijackLine").addEventListener("click", () => {
  hijackLineIndex = (hijackLineIndex + 1) % hijackLines.length;
  const line = hijackLines[hijackLineIndex];
  owlLine.textContent = line.owl;
  bluecatLine.textContent = line.bluecat;
  machineStep.textContent = String(hijackLineIndex + 1).padStart(2, "0");
  machineMode.textContent = hijackLineIndex % 2 === 0 ? "Green Owl input" : "Bluecat rewrite";
  funGain.textContent = `+${line.fun}%`;
  owlDamage.textContent = `-${line.damage}%`;
  chaos = Math.min(100, chaos + 8);
  hijacks += 404;
  addFeed("Lesson hijacked. Bluecat rewrote the owl energy.");
  updateChaos();
});

document.querySelectorAll(".ammo-card").forEach((card) => {
  card.addEventListener("click", async () => {
    const line = card.dataset.ammo;
    await navigator.clipboard?.writeText(line).catch(() => {});
    addFeed(`Ammo copied: ${line}`);
    chaos = Math.min(100, chaos + 5);
    updateChaos();
  });
});

document.querySelector(".sound-toggle").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const active = button.getAttribute("aria-pressed") === "true";
  button.setAttribute("aria-pressed", String(!active));
  button.lastChild.textContent = !active ? " Chaos on" : " Chaos off";
  document.body.classList.toggle("chaos-on", !active);
  addFeed(!active ? "Chaos mode is on." : "Chaos mode is quiet, barely.");
});

document.querySelectorAll("[data-scroll-target]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(button.dataset.scrollTarget).scrollIntoView({ behavior: "smooth" });
  });
});

document.querySelector(".copy-ca").addEventListener("click", async (event) => {
  const value = event.currentTarget.dataset.ca;
  await navigator.clipboard?.writeText(value).catch(() => {});
  event.currentTarget.textContent = "COPIED";
  addFeed("Contract placeholder copied. Replace it when CA is live.");
  window.setTimeout(() => {
    event.currentTarget.textContent = value;
  }, 900);
});

document.querySelectorAll(".quest-card").forEach((card) => {
  card.addEventListener("click", () => {
    chaos = Math.min(100, chaos + 10);
    hijacks += 777;
    addFeed(card.dataset.quest);
    updateChaos();
  });
});

document.querySelector("#clearFeed").addEventListener("click", () => {
  feedList.innerHTML = "";
  addFeed("Feed wiped. The lore remembers anyway.");
});

window.addEventListener("pointermove", (event) => {
  cursorGlow.style.setProperty("--x", `${event.clientX}px`);
  cursorGlow.style.setProperty("--y", `${event.clientY}px`);
});

renderLesson();
updateChaos();

const prompts = [
  { category: "GEOGRAPHY", text: "Name a country that starts with the letter A", answers: ["Afghanistan","Albania","Algeria","Andorra","Angola","Argentina","Armenia","Australia","Austria","Azerbaijan"] },
  { category: "ANIMALS", text: "Name an animal that lays eggs", answers: ["Chicken","Duck","Snake","Turtle","Penguin","Platypus","Ostrich","Eagle","Crocodile","Frog"] },
  { category: "FOOD", text: "Name a pizza topping", answers: ["Pepperoni","Mushrooms","Olives","Sausage","Cheese","Pineapple","Onions","Bacon","Bell pepper","Jalapeño"] },
  { category: "SCIENCE", text: "Name a planet in our solar system", answers: ["Mercury","Venus","Earth","Mars","Jupiter","Saturn","Uranus","Neptune"] },
  { category: "SPORTS", text: "Name an Olympic sport", answers: ["Swimming","Running","Gymnastics","Basketball","Football","Tennis","Cycling","Boxing","Wrestling","Archery"] },
  { category: "MOVIES", text: "Name a superhero", answers: ["Superman","Batman","Spider-Man","Wonder Woman","Hulk","Iron Man","Black Panther","Thor","Captain America","Flash"] },
  { category: "NATURE", text: "Name a type of tree", answers: ["Oak","Pine","Maple","Birch","Willow","Cherry","Cedar","Redwood","Palm","Apple"] },
  { category: "MUSIC", text: "Name an instrument you can play", answers: ["Piano","Guitar","Drums","Violin","Trumpet","Flute","Saxophone","Cello","Clarinet","Harp"] },
  { category: "SPACE", text: "Name something astronauts need", answers: ["Spacesuit","Helmet","Oxygen","Food","Water","Tether","Radio","Map","Training","Airlock"] },
  { category: "EVERYDAY", text: "Name something found in a kitchen", answers: ["Fork","Plate","Knife","Pan","Mug","Spoon","Fridge","Bowl","Toaster","Chair"] }
];

const $ = (id) => document.getElementById(id);
const screens = { start: $("startScreen"), game: $("gameScreen"), results: $("resultsScreen") };
let roundPrompts = [];
let promptIndex = 0;
let roundScore = 0;
let roundTiers = [];
let timeLeft = 25;
let timer = null;
let answered = false;
let soundEnabled = true;

const storage = {
  get(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
  },
  set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} }
};

function showScreen(name) {
  Object.values(screens).forEach(screen => screen.classList.add("hidden"));
  screens[name].classList.remove("hidden");
}

function updateStats() {
  $("bestScore").textContent = storage.get("krillionBest", 0);
  $("roundsPlayed").textContent = storage.get("krillionRounds", 0);
}

function normalize(value) {
  return value.toLowerCase().trim().replace(/[.\-']/g, "").replace(/\s+/g, " ");
}

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function startRound() {
  roundPrompts = shuffle(prompts).slice(0, 7);
  promptIndex = 0;
  roundScore = 0;
  roundTiers = [];
  $("liveScore").textContent = "0";
  showScreen("game");
  loadPrompt();
}

function loadPrompt() {
  clearInterval(timer);
  answered = false;
  timeLeft = 25;
  const prompt = roundPrompts[promptIndex];
  $("promptNumber").textContent = promptIndex + 1;
  $("category").textContent = prompt.category;
  $("promptText").textContent = prompt.text;
  $("answerInput").value = "";
  $("answerInput").disabled = false;
  $("answerForm").classList.remove("hidden");
  $("feedback").classList.add("hidden");
  $("nextButton").classList.add("hidden");
  $("timerBar").style.width = "100%";
  $("answerInput").focus();

  timer = setInterval(() => {
    timeLeft -= .1;
    $("timerBar").style.width = `${Math.max(0, timeLeft / 25 * 100)}%`;
    if (timeLeft <= 0) submitAnswer(true);
  }, 100);
}

function submitAnswer(timedOut = false) {
  if (answered) return;
  answered = true;
  clearInterval(timer);
  $("answerInput").disabled = true;

  const prompt = roundPrompts[promptIndex];
  const answer = timedOut ? "" : $("answerInput").value;
  const key = normalize(answer);
  const validIndex = prompt.answers.findIndex(item => normalize(item) === key);

  let tier, points;
  if (timedOut || !answer) {
    tier = "NO GUESS"; points = 0;
  } else if (validIndex === -1) {
    tier = "NOT ACCEPTED"; points = 0;
  } else {
    const raritySeed = storage.get(`answer-${normalize(prompt.text)}-${key}`, Math.random());
    storage.set(`answer-${normalize(prompt.text)}-${key}`, raritySeed);
    const answerRank = validIndex / prompt.answers.length;
    const rarity = Math.abs(raritySeed - answerRank);
    if (rarity < .12) { tier = "DEEP GEM"; points = 100; }
    else if (rarity < .28) { tier = "RARE FIND"; points = 80; }
    else if (rarity < .48) { tier = "SMART PICK"; points = 55; }
    else { tier = "COMMON"; points = 30; }
  }

  roundScore += points;
  roundTiers.push(tier);
  $("liveScore").textContent = roundScore;
  $("tierBadge").textContent = tier;
  $("earnedPoints").textContent = `+${points}`;
  $("feedbackAnswer").textContent = timedOut ? `Time! Try a rarer answer next prompt.` : (validIndex >= 0 ? `“${prompt.answers[validIndex]}”` : `“${answer}” was not accepted for this prompt.`);
  $("feedback").classList.remove("hidden");
  $("nextButton").textContent = promptIndex === 6 ? "SEE RESULTS →" : "NEXT PROMPT →";
  $("nextButton").classList.remove("hidden");
}

function nextPrompt() {
  if (!answered) return;
  promptIndex++;
  if (promptIndex >= 7) showResults();
  else loadPrompt();
}

function showResults() {
  showScreen("results");
  $("finalScore").textContent = roundScore;
  const deepGems = roundTiers.filter(tier => tier === "DEEP GEM").length;
  $("resultTitle").textContent = deepGems >= 3 ? "Deep thinker!" : roundScore >= 300 ? "Rare instinct!" : "Good effort!";

  $("resultTiers").innerHTML = roundTiers.map(tier => `<span class="tier-chip">${tier}</span>`).join("");
  const best = storage.get("krillionBest", 0);
  if (roundScore > best) storage.set("krillionBest", roundScore);
  storage.set("krillionRounds", storage.get("krillionRounds", 0) + 1);
  updateStats();
}

$("startButton").addEventListener("click", startRound);
$("playAgainButton").addEventListener("click", startRound);
$("homeButton").addEventListener("click", () => showScreen("start"));
$("answerForm").addEventListener("submit", event => { event.preventDefault(); submitAnswer(); });
$("nextButton").addEventListener("click", nextPrompt);
$("soundButton").addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  $("soundButton").textContent = soundEnabled ? "♪" : "×";
});

updateStats();

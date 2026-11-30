const prompts = [
  { category: "GEOGRAPHY", text: "Name a country that starts with the letter A", answers: ["Afghanistan","Albania","Algeria","Andorra","Angola","Argentina","Armenia","Australia","Austria","Azerbaijan"] },
  { category: "ANIMALS", text: "Name an animal that lays eggs", answers: ["Chicken","Duck","Snake","Turtle","Penguin","Platypus","Ostrich","Eagle","Crocodile","Frog","Fish","Lizard","Robin","Emu","Salamander"] },
  { category: "FOOD", text: "Name a pizza topping", answers: ["Pepperoni","Mushrooms","Olives","Sausage","Cheese","Pineapple","Onions","Bacon","Bell Pepper","Jalapeño","Tomato","Anchovies","Chicken","Spinach","Ham","Garlic"] },
  { category: "SCIENCE", text: "Name a planet in our solar system", answers: ["Mercury","Venus","Earth","Mars","Jupiter","Saturn","Uranus","Neptune"] },
  { category: "SPORTS", text: "Name an Olympic sport", answers: ["Swimming","Running","Gymnastics","Basketball","Football","Tennis","Cycling","Boxing","Wrestling","Archery","Fencing","Rowing","Sailing","Surfing","Skateboarding","Badminton"] },
  { category: "MOVIES", text: "Name a superhero", answers: ["Superman","Batman","Spider-Man","Wonder Woman","Hulk","Iron Man","Black Panther","Thor","Captain America","Flash","Aquaman","Green Lantern","Supergirl","Catwoman","Doctor Strange","Black Widow"] },
  { category: "NATURE", text: "Name a type of tree", answers: ["Oak","Pine","Maple","Birch","Willow","Cherry","Cedar","Redwood","Palm","Apple","Elm","Spruce","Aspen","Cypress","Sycamore","Magnolia"] },
  { category: "MUSIC", text: "Name an instrument you can play", answers: ["Piano","Guitar","Drums","Violin","Trumpet","Flute","Saxophone","Cello","Clarinet","Harp","Trombone","Ukulele","Bass Guitar","Oboe","Tuba","Xylophone"] },
  { category: "EVERYDAY", text: "Name something found in a kitchen", answers: ["Fork","Plate","Knife","Pan","Mug","Spoon","Fridge","Bowl","Toaster","Chair","Blender","Colander","Whisk","Microwave","Kettle","Measuring Cup"] },
  { category: "HARRY POTTER", text: "Name a Hogwarts house", answers: ["Gryffindor","Hufflepuff","Ravenclaw","Slytherin"] },
  { category: "GAMES", text: "Name a popular video game", answers: ["Minecraft","Fortnite","Roblox","Mario Kart","Super Mario Bros","Zelda","Pokémon","Call of Duty","Among Us","Valorant","Overwatch","Tetris","Pac-Man","Five Nights at Freddy's","Brawl Stars","Rocket League"] },
  { category: "CARS", text: "Name a car brand", answers: ["Toyota","Ford","Honda","Chevrolet","BMW","Mercedes-Benz","Tesla","Audi","Nissan","Volkswagen","Hyundai","Kia","Jeep","Mazda","Subaru","Porsche"] },
  { category: "COUNTRIES", text: "Name a country in Europe", answers: ["France","Germany","Spain","Italy","Portugal","Netherlands","Belgium","Sweden","Norway","Finland","Poland","Greece","Ireland","Denmark","Austria","Switzerland"] },
  { category: "COLORS", text: "Name a color", answers: ["Red","Blue","Green","Yellow","Orange","Purple","Pink","Black","White","Brown","Gray","Teal","Silver","Gold","Turquoise","Violet"] },
  { category: "SCHOOL", text: "Name a subject students study in school", answers: ["Math","Science","English","History","Art","Music","Geography","Chemistry","Physics","Biology","Computer Science","Drama","PE","Spanish","French","Economics"] },
  { category: "SPORTS", text: "Name a professional sports league", answers: ["NFL","NBA","MLB","NHL","MLS","Premier League","La Liga","Serie A","Bundesliga","WNBA","NASCAR","Formula 1","UFC","NCAA","IPL","Ligue 1"] },
  { category: "FOOD", text: "Name a fruit", answers: ["Apple","Banana","Orange","Strawberry","Grape","Watermelon","Peach","Pear","Mango","Pineapple","Cherry","Blueberry","Kiwi","Lemon","Raspberry","Coconut"] },
  { category: "FOOD", text: "Name a vegetable", answers: ["Carrot","Broccoli","Spinach","Potato","Tomato","Corn","Cucumber","Onion","Pepper","Lettuce","Cabbage","Celery","Peas","Cauliflower","Eggplant","Pumpkin"] },
  { category: "WEATHER", text: "Name a type of weather", answers: ["Sunny","Rainy","Snowy","Cloudy","Windy","Stormy","Foggy","Thunderstorm","Hail","Sleet","Tornado","Hurricane","Drought","Humid","Drizzle","Blizzard"] },
  { category: "ANIMALS", text: "Name an animal that lives in the ocean", answers: ["Whale","Shark","Dolphin","Octopus","Sea Turtle","Seal","Crab","Jellyfish","Seahorse","Clownfish","Octopus","Ray","Starfish","Lobster","Squid","Orca"] },
  { category: "OCEAN", text: "Name something you might find underwater", answers: ["Coral","Seaweed","Shell","Treasure Chest","Shipwreck","Fish","Sand","Rock","Submarine","Pearl","Anchor","Starfish","Crab","Anemone","Diver","Octopus"] },
  { category: "MOVIES", text: "Name a Disney movie", answers: ["Lion King","Frozen","Toy Story","Moana","Encanto","Aladdin","Mulan","Finding Nemo","Beauty and the Beast","The Little Mermaid","Cars","Cinderella","Tangled","Up","Zootopia","The Incredibles"] },
  { category: "TV", text: "Name a TV streaming service", answers: ["Netflix","Disney Plus","Hulu","Max","Amazon Prime Video","YouTube","Apple TV Plus","Paramount Plus","Peacock","Crunchyroll","Discovery Plus","Tubi","Sling TV","ESPN Plus","Fubo","Pluto TV"] },
  { category: "HISTORY", text: "Name a famous ancient civilization", answers: ["Egyptians","Romans","Greeks","Mayans","Aztecs","Incas","Vikings","Mesopotamians","Persians","Chinese","Phoenicians","Ottomans","Carthaginians","Celts","Babylonians","Mongols"] },
  { category: "SPACE", text: "Name a famous space object", answers: ["Moon","Sun","Earth","Milky Way","Andromeda","Hubble Telescope","International Space Station","Jupiter","Saturn","Comet Halley","Black Hole","Polaris","The Moon","Mars","Asteroid Belt","The ISS"] },
  { category: "CLOTHING", text: "Name an item of clothing", answers: ["Shirt","Pants","Dress","Skirt","Shoes","Hat","Jacket","Socks","Sweater","Shorts","Scarf","Gloves","Coat","T-Shirt","Jeans","Sandals"] },
  { category: "TECH", text: "Name a social media app", answers: ["Instagram","TikTok","Facebook","Snapchat","YouTube","X","Reddit","Pinterest","LinkedIn","Discord","Threads","WhatsApp","Telegram","Twitch","Tumblr","BeReal"] },
  { category: "BODY", text: "Name a part of the human body", answers: ["Head","Arm","Leg","Hand","Foot","Heart","Brain","Eye","Ear","Nose","Mouth","Knee","Elbow","Finger","Lung","Stomach"] },
  { category: "HOLIDAYS", text: "Name a holiday", answers: ["Christmas","Halloween","Thanksgiving","Easter","New Year's","Valentine's Day","Independence Day","Labor Day","Memorial Day","Hanukkah","Kwanzaa","St. Patrick's Day","April Fool's Day","Mother's Day","Father's Day","Earth Day"] },
  { category: "SOUND", text: "Name an animal that makes a loud sound", answers: ["Lion","Elephant","Wolf","Howler Monkey","Seal","Rooster","Parrot","Whale","Orangutan","Dog","Cow","Turkey","Geese","Hyena","Peacock","Alligator"] },
  { category: "LANGUAGES", text: "Name a language", answers: ["English","Spanish","French","German","Mandarin","Japanese","Arabic","Portuguese","Italian","Korean","Russian","Hindi","Dutch","Swedish","Greek","Turkish"] },
  { category: "FAST FOOD", text: "Name a fast-food restaurant", answers: ["McDonald's","Burger King","Wendy's","Taco Bell","KFC","Subway","Chick-fil-A","Domino's","Pizza Hut","Popeyes","Chipotle","Dairy Queen","Arby's","Sonic","Five Guys","In-N-Out"] }
];

const $ = id => document.getElementById(id);
const screens = { start: $("startScreen"), game: $("gameScreen"), results: $("resultsScreen") };
let roundPrompts = [], promptIndex = 0, roundScore = 0, roundTiers = [], timeLeft = 25, timer = null, answered = false;

const storage = {
  get: (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } },
  set: (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} }
};

function show(name) {
  Object.values(screens).forEach(screen => screen.classList.add("hidden"));
  screens[name].classList.remove("hidden");
  document.body.classList.toggle("ocean-active", name === "game");
}

function updateStats() {
  $("bestScore").textContent = storage.get("krillionBest", 0);
  $("roundsPlayed").textContent = storage.get("krillionRounds", 0);
}

function normalize(value) {
  return value.toLowerCase().trim().replace(/[^a-z0-9\s]/g, "").replace(/\s+/g, " ");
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
  show("game");
  loadPrompt();
}

function updateDive(progress) {
  const pct = Math.min(100, progress);
  $("diver").style.top = `${15 + pct * .62}%`;
  $("diver").style.left = `${50 + Math.sin(pct / 100 * Math.PI * 2) * 16}%`;
  $("depthMarker").style.top = `${pct}%`;
  $("depthLabel").textContent = `${Math.round(pct * 24)} m`;
}

function loadPrompt() {
  clearInterval(timer);
  answered = false;
  timeLeft = 25;
  const prompt = roundPrompts[promptIndex];
  $("promptNumber").textContent = `${promptIndex + 1} / 7`;
  $("category").textContent = prompt.category;
  $("promptText").textContent = prompt.text;
  $("answerInput").value = "";
  $("answerInput").disabled = false;
  $("answerInput").focus();
  $("feedback").classList.add("hidden");
  $("retryButton").classList.add("hidden");
  $("nextButton").classList.add("hidden");
  $("submitButton").disabled = false;
  $("timerBar").style.width = "100%";
  updateDive(promptIndex * 100 / 7);
  timer = setInterval(() => {
    timeLeft -= .1;
    $("timerBar").style.width = `${Math.max(0, timeLeft / 25 * 100)}%`;
    if (timeLeft <= 0) submitAnswer(true);
  }, 100);
}

function submitAnswer(timedOut = false) {
  if (answered) return;
  const prompt = roundPrompts[promptIndex];
  const answer = timedOut ? "" : $("answerInput").value.trim();
  const key = normalize(answer);

  if (!timedOut && !key) {
    $("feedbackAnswer").textContent = "Type an answer first.";
    $("feedback").classList.remove("hidden");
    return;
  }

  const index = prompt.answers.findIndex(item => normalize(item) === key);
  if (index < 0 && !timedOut) {
    clearInterval(timer);
    $("answerInput").disabled = false;
    $("answerInput").select();
    $("tierBadge").textContent = "NOT ACCEPTED";
    $("earnedPoints").textContent = "0";
    $("feedbackAnswer").textContent = `“${answer}” is not accepted. Try a different answer!`;
    $("feedback").classList.remove("hidden");
    $("retryButton").classList.remove("hidden");
    timer = setInterval(() => {
      timeLeft -= .1;
      $("timerBar").style.width = `${Math.max(0, timeLeft / 25 * 100)}%`;
      if (timeLeft <= 0) submitAnswer(true);
    }, 100);
    return;
  }

  answered = true;
  clearInterval(timer);
  $("answerInput").disabled = true;
  $("submitButton").disabled = true;
  $("retryButton").classList.add("hidden");

  let tier = "NO GUESS", points = 0;
  if (!timedOut) {
    const seed = storage.get(`answer-${normalize(prompt.text)}-${key}`, Math.random());
    storage.set(`answer-${normalize(prompt.text)}-${key}`, seed);
    if (seed > .82) { tier = "DEEP GEM"; points = 100; }
    else if (seed > .58) { tier = "RARE FIND"; points = 80; }
    else if (seed > .32) { tier = "SMART PICK"; points = 55; }
    else { tier = "COMMON CATCH"; points = 30; }
  }

  roundScore += points;
  roundTiers.push(tier);
  $("liveScore").textContent = roundScore;
  $("tierBadge").textContent = tier;
  $("earnedPoints").textContent = `+${points}`;
  $("feedbackAnswer").textContent = timedOut ? "Time! Dive onward to the next prompt." : `Accepted: “${prompt.answers[index]}”`;
  $("feedback").classList.remove("hidden");
  $("nextButton").textContent = promptIndex === 6 ? "See results →" : "Next prompt →";
  $("nextButton").classList.remove("hidden");
  updateDive((promptIndex + 1) * 100 / 7);
}

function nextPrompt() {
  if (!answered) return;
  promptIndex++;
  promptIndex >= 7 ? showResults() : loadPrompt();
}

function showResults() {
  show("results");
  $("finalScore").textContent = roundScore;
  $("resultTitle").textContent = roundTiers.filter(tier => tier === "DEEP GEM").length >= 3 ? "Deep explorer!" : roundScore >= 300 ? "Rare instinct!" : "Dive complete";
  $("resultTiers").innerHTML = roundTiers.map(tier => `<span>${tier}</span>`).join("");
  const best = storage.get("krillionBest", 0);
  if (roundScore > best) storage.set("krillionBest", roundScore);
  storage.set("krillionRounds", storage.get("krillionRounds", 0) + 1);
  updateStats();
}

for (let i = 0; i < 28; i++) {
  const bubble = document.createElement("i");
  bubble.style.left = `${Math.random() * 100}%`;
  bubble.style.animationDelay = `${Math.random() * 5}s`;
  bubble.style.animationDuration = `${4 + Math.random() * 5}s`;
  $("bubbles").appendChild(bubble);
}

$("startButton").onclick = startRound;
$("playAgainButton").onclick = startRound;
$("homeButton").onclick = () => show("start");
$("answerForm").onsubmit = event => { event.preventDefault(); submitAnswer(); };
$("retryButton").onclick = () => {
  $("answerInput").value = "";
  $("answerInput").focus();
  $("retryButton").classList.add("hidden");
  $("feedback").classList.add("hidden");
};
$("nextButton").onclick = nextPrompt;
$("soundButton").onclick = event => {
  event.currentTarget.textContent = event.currentTarget.textContent === "♪" ? "×" : "♪";
};
updateStats();

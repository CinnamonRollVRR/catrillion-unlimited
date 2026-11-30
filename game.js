const prompts=[
{category:"GEOGRAPHY",text:"Name a country that starts with the letter A",answers:["Afghanistan","Albania","Algeria","Andorra","Angola","Argentina","Armenia","Australia","Austria","Azerbaijan"]},
{category:"ANIMALS",text:"Name an animal that lays eggs",answers:["Chicken","Duck","Snake","Turtle","Penguin","Platypus","Ostrich","Eagle","Crocodile","Frog"]},
{category:"FOOD",text:"Name a pizza topping",answers:["Pepperoni","Mushrooms","Olives","Sausage","Cheese","Pineapple","Onions","Bacon","Bell Pepper","Jalapeño"]},
{category:"SCIENCE",text:"Name a planet in our solar system",answers:["Mercury","Venus","Earth","Mars","Jupiter","Saturn","Uranus","Neptune"]},
{category:"SPORTS",text:"Name an Olympic sport",answers:["Swimming","Running","Gymnastics","Basketball","Football","Tennis","Cycling","Boxing","Wrestling","Archery"]},
{category:"MOVIES",text:"Name a superhero",answers:["Superman","Batman","Spider-Man","Wonder Woman","Hulk","Iron Man","Black Panther","Thor","Captain America","Flash"]},
{category:"NATURE",text:"Name a type of tree",answers:["Oak","Pine","Maple","Birch","Willow","Cherry","Cedar","Redwood","Palm","Apple"]},
{category:"MUSIC",text:"Name an instrument you can play",answers:["Piano","Guitar","Drums","Violin","Trumpet","Flute","Saxophone","Cello","Clarinet","Harp"]},
{category:"EVERYDAY",text:"Name something found in a kitchen",answers:["Fork","Plate","Knife","Pan","Mug","Spoon","Fridge","Bowl","Toaster","Chair"]}
];

const $=id=>document.getElementById(id);
const screens={start:$('startScreen'),game:$('gameScreen'),results:$('resultsScreen')};
let roundPrompts=[],promptIndex=0,roundScore=0,roundTiers=[],timeLeft=25,timer=null,answered=false;
const storage={get:(k,f)=>{try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};

function show(name){Object.values(screens).forEach(s=>s.classList.add('hidden'));screens[name].classList.remove('hidden')}
function updateStats(){ $('bestScore').textContent=storage.get('krillionBest',0);$('roundsPlayed').textContent=storage.get('krillionRounds',0)}
function normalize(v){return v.toLowerCase().trim().replace(/[^a-z0-9\s]/g,'').replace(/\s+/g,' ')}
function shuffle(a){return [...a].sort(()=>Math.random()-.5)}

function startRound(){roundPrompts=shuffle(prompts).slice(0,7);promptIndex=0;roundScore=0;roundTiers=[];$('liveScore').textContent='0';show('game');loadPrompt()}

function loadPrompt(){
 clearInterval(timer);answered=false;timeLeft=25;
 const p=roundPrompts[promptIndex];$('promptNumber').textContent=`${promptIndex+1} / 7`;$('category').textContent=p.category;$('promptText').textContent=p.text;
 $('answerInput').value='';$('answerInput').disabled=false;$('answerInput').focus();$('feedback').classList.add('hidden');$('retryButton').classList.add('hidden');$('nextButton').classList.add('hidden');$('submitButton').disabled=false;$('timerBar').style.width='100%';
 updateDive(promptIndex*100/7);
 timer=setInterval(()=>{timeLeft-=.1;$('timerBar').style.width=`${Math.max(0,timeLeft/25*100)}%`;if(timeLeft<=0) submitAnswer(true)},100);
}

function updateDive(depth){
 const percent=Math.min(100,depth);$('depthMarker').style.top=`${percent}%;`;$('diver').style.top=`${Math.min(115,28+percent*1.05)}px`;$('depthLabel').textContent=`${Math.round(percent*2)}m`;
}

function submitAnswer(timedOut=false){
 if(answered)return;
 const p=roundPrompts[promptIndex],answer=timedOut?'':$('answerInput').value.trim(),key=normalize(answer);
 if(!timedOut&&!key){$('feedbackAnswer').textContent='Type an answer first.';$('feedback').classList.remove('hidden');return}
 const index=p.answers.findIndex(a=>normalize(a)==key);
 if(index<0&&!timedOut){
  clearInterval(timer);answered=false;$('answerInput').disabled=false;$('answerInput').select();$('tierBadge').textContent='NOT ACCEPTED';$('earnedPoints').textContent='0';$('feedbackAnswer').textContent=`“${answer}” is not on this dive. Try another answer!`;$('feedback').classList.remove('hidden');$('retryButton').classList.remove('hidden');$('submitButton').disabled=false;
  timer=setInterval(()=>{timeLeft-=.1;$('timerBar').style.width=`${Math.max(0,timeLeft/25*100)}%`;if(timeLeft<=0)submitAnswer(true)},100);return;
 }
 answered=true;clearInterval(timer);$('answerInput').disabled=true;$('submitButton').disabled=true;$('retryButton').classList.add('hidden');
 let tier='NO GUESS',points=0;
 if(!timedOut){
  const seed=storage.get(`answer-${normalize(p.text)}-${key}`,Math.random());storage.set(`answer-${normalize(p.text)}-${key}`,seed);
  const rarity=seed;
  if(rarity>.82){tier='DEEP GEM';points=100}else if(rarity>.58){tier='RARE FIND';points=80}else if(rarity>.32){tier='SMART PICK';points=55}else{tier='COMMON CATCH';points=30}
 }
 roundScore+=points;roundTiers.push(tier);$('liveScore').textContent=roundScore;$('tierBadge').textContent=tier;$('earnedPoints').textContent=`+${points}`;$('feedbackAnswer').textContent=timedOut?'Time! Keep going to reach the next depth.':`Accepted: “${p.answers[index]}”`;$('feedback').classList.remove('hidden');$('nextButton').textContent=promptIndex==6?'See results →':'Next prompt →';$('nextButton').classList.remove('hidden');updateDive((promptIndex+1)*100/7);
}

function nextPrompt(){if(!answered)return;promptIndex++;promptIndex>=7?showResults():loadPrompt()}
function showResults(){show('results');$('finalScore').textContent=roundScore;$('resultTitle').textContent=roundTiers.filter(t=>t=='DEEP GEM').length>=3?'Deep explorer!':roundScore>=300?'Rare instinct!':'Dive complete';$('resultTiers').innerHTML=roundTiers.map(t=>`<span>${t}</span>`).join('');const best=storage.get('krillionBest',0);if(roundScore>best)storage.set('krillionBest',roundScore);storage.set('krillionRounds',storage.get('krillionRounds',0)+1);updateStats()}

for(let i=0;i<18;i++){const b=document.createElement('i');b.style.left=`${Math.random()*100}%`;b.style.animationDelay=`${Math.random()*4}s`;b.style.animationDuration=`${3+Math.random()*3}s`; $('bubbles').appendChild(b)}
$('startButton').onclick=startRound;$('playAgainButton').onclick=startRound;$('homeButton').onclick=()=>show('start');$('answerForm').onsubmit=e=>{e.preventDefault();submitAnswer()};$('retryButton').onclick=()=>{$('answerInput').value='';$('answerInput').focus();$('retryButton').classList.add('hidden');$('feedback').classList.add('hidden')};$('nextButton').onclick=nextPrompt;$('soundButton').onclick=e=>{e.currentTarget.textContent=e.currentTarget.textContent=='♪'?'×':'♪'};
updateStats();

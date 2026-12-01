(() => {
  const $ = id => document.getElementById(id);
  const originalSubmit = window.submitAnswer;
  const originalNext = window.nextPrompt;
  const form = $('answerForm');
  if (typeof originalSubmit !== 'function' || typeof originalNext !== 'function' || !form) return;

  let revealTimer = null;
  let showingReveal = false;
  let processingAnswer = false;
  const rarity = [
    { name: 'SEA SURFACE FIND', points: 20 },
    { name: 'RARE FIND', points: 45 },
    { name: 'DEEP CATCH', points: 75 },
    { name: 'ONE IN A KRILLION', points: 120 }
  ];

  function clean(value) {
    return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s]/g, '').trim().replace(/\s+/g, ' ');
  }
  function editDistance(a, b) {
    const row = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      let diagonal = row[0]; row[0] = i;
      for (let j = 1; j <= b.length; j++) {
        const above = row[j];
        row[j] = Math.min(row[j] + 1, row[j - 1] + 1, diagonal + (a[i - 1] === b[j - 1] ? 0 : 1));
        diagonal = above;
      }
    }
    return row[b.length];
  }
  function closestAnswer(input, answers) {
    const typed = clean(input);
    if (!typed) return null;
    const ranked = answers.map(answer => ({ answer, distance: editDistance(typed, clean(answer)) })).sort((a, b) => a.distance - b.distance);
    const best = ranked[0], runnerUp = ranked[1];
    const limit = typed.length < 5 ? 1 : typed.length < 10 ? 1 : 2;
    return !best || best.distance === 0 || best.distance > limit || (runnerUp && runnerUp.distance === best.distance) ? null : best.answer;
  }
  async function askAI(prompt) {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 2500);
    try {
      const response = await fetch('/api/answers', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ category: prompt.category, question: prompt.text, knownAnswers: prompt.answers.slice(0, 40) }), signal: controller.signal
      });
      if (!response.ok) return [];
      const data = await response.json();
      return Array.isArray(data.answers) ? data.answers.filter(answer => typeof answer === 'string').slice(0, 40) : [];
    } catch { return []; } finally { clearTimeout(timeout); }
  }
  function matchingAnswer(input, prompt) {
    const typed = clean(input);
    const exact = prompt.answers.find(answer => clean(answer) === typed);
    if (exact) return exact;
    // Accept natural phrasing such as “ostrich egg” for the answer “Ostrich”.
    if (/lays? eggs?/i.test(prompt.text)) {
      const stripped = typed.replace(/\b(egg|eggs)\b/g, '').trim();
      const eggMatch = prompt.answers.find(answer => clean(answer) === stripped);
      if (eggMatch) return eggMatch;
    }
    return closestAnswer(input, prompt.answers);
  }
  function applyFixedRarity(prompt, answer) {
    const index = prompt.answers.findIndex(item => clean(item) === clean(answer));
    if (index < 0 || !Array.isArray(roundTiers) || !roundTiers.length) return null;
    // Answer arrays are ordered from familiar to less common, so each answer always keeps its tier.
    const tierIndex = Math.min(3, Math.floor(index * 4 / prompt.answers.length));
    const selected = rarity[tierIndex];
    const previousPoints = Number($('earnedPoints').textContent.replace(/[^\d-]/g, '')) || 0;
    roundScore += selected.points - previousPoints;
    roundTiers[roundTiers.length - 1] = selected.name;
    $('liveScore').textContent = roundScore;
    $('tierBadge').textContent = selected.name;
    $('earnedPoints').textContent = `+${selected.points}`;
    return selected;
  }
  function setFishDepth(progress) {
    document.documentElement.style.setProperty('--depth-progress', progress);
    const meters = Math.round(progress * 2400);
    if ($('depthLabel')) $('depthLabel').textContent = `${meters} m`;
    if ($('sideDepth')) $('sideDepth').textContent = `${meters} m`;
    if ($('depthMarker')) $('depthMarker').style.top = `${progress * 100}%`;
    if ($('sideDepthMarker')) $('sideDepthMarker').style.top = `${progress * 100}%`;
    if ($('sideFish')) $('sideFish').style.top = `${8 + progress * 76}%`;
    if ($('diver')) $('diver').style.top = `${12 + progress * 68}%`;
  }
  function installPixelFish(id) {
    const fish = $(id);
    if (!fish) return;
    fish.innerHTML = '<svg class="pixel-fish-svg" viewBox="0 0 16 10" aria-hidden="true"><g fill="#a9b69e"><path d="M4 2h7v1h2v1h2v2h-2v1h-2v1H4V7H2V6H1V4h1V3h2z"/><path fill="#778d7b" d="M5 7h6v1H5zM3 3h2v1H3z"/><path fill="#526b67" d="M0 3h2v4H0zM2 2h2v1H2zM2 7h2v1H2z"/><path fill="#d5d0ae" d="M11 3h1v1h-1z"/><path fill="#233c45" d="M12 3h1v1h-1z"/><path fill="#405d60" d="M7 1h3v1H7zM7 8h3v1H7z"/></g></svg>';
  }
  function showCelebration(tier) {
    const pick = $('pickResult');
    pick.querySelector('.celebration-particles')?.remove();
    pick.classList.remove('tier-sea-surface-find', 'tier-rare-find', 'tier-deep-catch', 'tier-one-in-a-krillion', 'tier-no-guess');
    const slug = tier.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');
    pick.classList.add(`tier-${slug}`);
    if (!rarity.some(entry => entry.name === tier)) return;
    const burst = document.createElement('div');
    burst.className = 'celebration-particles';
    burst.setAttribute('aria-hidden', 'true');
    const count = tier === 'ONE IN A KRILLION' ? 42 : tier === 'DEEP CATCH' ? 28 : tier === 'RARE FIND' ? 18 : 8;
    for (let i = 0; i < count; i++) {
      const particle = document.createElement('i');
      particle.style.setProperty('--x', `${Math.random() * 100}%`);
      particle.style.setProperty('--delay', `${Math.random() * .35}s`);
      particle.style.setProperty('--spin', `${Math.random() * 540 - 270}deg`);
      particle.textContent = tier === 'ONE IN A KRILLION' ? '★' : tier === 'DEEP CATCH' ? '◆' : tier === 'RARE FIND' ? '✦' : '▪';
      burst.appendChild(particle);
    }
    pick.prepend(burst);
  }
  async function showAfterAnswer(timedOut = false) {
    if (showingReveal || processingAnswer) return;
    const input = $('answerInput');
    const typed = input.value.trim();
    const prompt = typeof prompts !== 'undefined' ? prompts.find(item => item.text === $('promptText').textContent) : null;
    if (!timedOut && typed && prompt) {
      processingAnswer = true;
      $('submitButton').disabled = true;
      let match = matchingAnswer(typed, prompt);
      if (!match) {
        const generated = await askAI(prompt);
        for (const answer of generated) if (!prompt.answers.some(existing => clean(existing) === clean(answer))) prompt.answers.push(answer);
        match = matchingAnswer(typed, prompt);
      }
      if (match) {
        input.value = match;
        originalSubmit(false);
        if (input.disabled) {
          const selected = applyFixedRarity(prompt, match);
          if (selected) $('feedbackAnswer').textContent = clean(typed) === clean(match) ? `Accepted: “${match}”` : `Accepted: “${match}” (corrected from “${typed}”)`;
        }
      } else {
        originalSubmit(false);
        // Re-enable submit after a rejected guess; retrying stays on this prompt.
        $('submitButton').disabled = false;
      }
      processingAnswer = false;
    } else {
      originalSubmit(timedOut);
    }
    if (!input.disabled) return;

    showingReveal = true;
    const number = Number(($('promptNumber').textContent.match(/\d+/) || [1])[0]);
    const progress = Math.min(1, number / 7);
    setFishDepth(progress); // Every resolved answer, including a timeout, advances the fish.
    $('answerCard').classList.add('is-diving');
    $('answerReveal').classList.remove('hidden');
    $('diveWaiting').classList.remove('hidden');
    $('pickResult').classList.add('hidden');
    const tier = $('tierBadge').textContent;
    const points = $('earnedPoints').textContent;
    const feedback = $('feedbackAnswer').textContent;
    const answerText = timedOut ? 'Time ran out—no answer this time.' : feedback.replace(/^Accepted:\s*/i, '');
    clearTimeout(revealTimer);
    revealTimer = window.setTimeout(() => {
      $('diveWaiting').classList.add('hidden');
      $('revealTier').textContent = tier;
      $('revealPoints').textContent = points;
      $('revealAnswer').textContent = answerText;
      $('pickResult').classList.remove('hidden');
      showCelebration(tier);
    }, 1750);
  }

  installPixelFish('diver');
  installPixelFish('sideFish');
  $('retryButton').addEventListener('click', () => {
    $('answerInput').disabled = false;
    $('submitButton').disabled = false;
    $('answerInput').focus();
  });
  window.submitAnswer = showAfterAnswer;
  form.addEventListener('submit', event => {
    event.preventDefault();
    event.stopImmediatePropagation();
    showAfterAnswer(false);
  }, true);
  $('revealContinue').addEventListener('click', () => {
    if (!showingReveal) return;
    clearTimeout(revealTimer);
    $('answerReveal').classList.add('hidden');
    $('answerCard').classList.remove('is-diving');
    showingReveal = false;
    originalNext();
  });
})();

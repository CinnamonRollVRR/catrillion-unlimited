(() => {
  const $ = id => document.getElementById(id);
  const originalSubmit = window.submitAnswer;
  const originalNext = window.nextPrompt;
  const form = $('answerForm');
  if (typeof originalSubmit !== 'function' || typeof originalNext !== 'function' || !form) return;

  let revealTimer = null;
  let showingReveal = false;
  let processingAnswer = false;
  const tierNames = ['DEEP GEM', 'RARE FIND', 'SMART PICK', 'COMMON CATCH'];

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
    if (!best || best.distance === 0 || best.distance > limit || (runnerUp && runnerUp.distance === best.distance)) return null;
    return best.answer;
  }

  async function askAI(prompt) {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 3500);
    try {
      const response = await fetch('/api/answers', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ category: prompt.category, question: prompt.text, knownAnswers: prompt.answers.slice(0, 40) }),
        signal: controller.signal
      });
      if (!response.ok) return [];
      const data = await response.json();
      return Array.isArray(data.answers) ? data.answers.filter(answer => typeof answer === 'string').slice(0, 40) : [];
    } catch { return []; }
    finally { clearTimeout(timeout); }
  }

  function setFishDepth(progress) {
    document.documentElement.style.setProperty('--depth-progress', progress);
    const meters = Math.round(progress * 2400);
    if ($('depthLabel')) $('depthLabel').textContent = `${meters} m`;
    if ($('sideDepth')) $('sideDepth').textContent = `${meters} m`;
    if ($('depthMarker')) $('depthMarker').style.top = `${progress * 100}%`;
    if ($('sideDepthMarker')) $('sideDepthMarker').style.top = `${progress * 100}%`;
    // Move the companion down on every resolved prompt, whether correct or timed out.
    if ($('sideFish')) $('sideFish').style.top = `${8 + progress * 76}%`;
    if ($('diver')) $('diver').style.top = `${12 + progress * 68}%`;
  }

  function showCelebration(tier) {
    const pick = $('pickResult');
    const old = pick.querySelector('.celebration-particles');
    if (old) old.remove();
    pick.classList.remove('tier-deep-gem', 'tier-rare-find', 'tier-smart-pick', 'tier-common-catch', 'tier-no-guess');
    const slug = tier.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');
    pick.classList.add(`tier-${slug}`);
    if (!tierNames.includes(tier)) return;

    const burst = document.createElement('div');
    burst.className = 'celebration-particles';
    burst.setAttribute('aria-hidden', 'true');
    const count = tier === 'DEEP GEM' ? 42 : tier === 'RARE FIND' ? 30 : tier === 'SMART PICK' ? 20 : 10;
    for (let i = 0; i < count; i++) {
      const particle = document.createElement('i');
      particle.style.setProperty('--x', `${Math.random() * 100}%`);
      particle.style.setProperty('--delay', `${Math.random() * .45}s`);
      particle.style.setProperty('--spin', `${Math.random() * 540 - 270}deg`);
      particle.textContent = tier === 'DEEP GEM' ? '✦' : tier === 'RARE FIND' ? '◆' : tier === 'SMART PICK' ? '✧' : '▪';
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
      let match = closestAnswer(typed, prompt.answers);
      if (!match) {
        const generated = await askAI(prompt);
        for (const answer of generated) {
          if (!prompt.answers.some(existing => clean(existing) === clean(answer))) prompt.answers.push(answer);
        }
        match = closestAnswer(typed, prompt.answers);
      }
      if (match) {
        input.value = match;
        originalSubmit(false);
        if (input.disabled && clean(typed) !== clean(match)) $('feedbackAnswer').textContent = `Accepted: “${match}” (corrected from “${typed}”)`;
      } else {
        originalSubmit(false);
      }
      processingAnswer = false;
    } else {
      originalSubmit(timedOut);
    }

    if (!input.disabled) return;
    showingReveal = true;
    const number = Number(($('promptNumber').textContent.match(/\d+/) || [1])[0]);
    const progress = Math.min(1, number / 7);
    setFishDepth(progress);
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
    }, 1650);
  }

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

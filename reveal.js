(() => {
  const $ = id => document.getElementById(id);
  const originalSubmit = window.submitAnswer;
  const originalNext = window.nextPrompt;
  const form = $('answerForm');
  if (typeof originalSubmit !== 'function' || typeof originalNext !== 'function' || !form) return;

  let revealTimer = null;
  let showingReveal = false;
  let processingAnswer = false;

  function clean(value) {
    return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s]/g, '').trim().replace(/\s+/g, ' ');
  }

  function editDistance(a, b) {
    const row = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      let diagonal = row[0];
      row[0] = i;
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
    const ranked = answers.map(answer => ({ answer, distance: editDistance(typed, clean(answer)) }))
      .sort((a, b) => a.distance - b.distance);
    const best = ranked[0];
    const runnerUp = ranked[1];
    const limit = typed.length < 5 ? 1 : typed.length < 10 ? 1 : 2;
    if (!best || best.distance === 0 || best.distance > limit) return null;
    if (runnerUp && runnerUp.distance === best.distance) return null;
    return best.answer;
  }

  async function askAI(prompt) {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 3500);
    try {
      const response = await fetch('/api/answers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ category: prompt.category, question: prompt.text, knownAnswers: prompt.answers.slice(0, 40) }),
        signal: controller.signal
      });
      if (!response.ok) return [];
      const data = await response.json();
      return Array.isArray(data.answers) ? data.answers.filter(a => typeof a === 'string').slice(0, 40) : [];
    } catch {
      // GitHub Pages is static and has no /api route. Keep using the built-in answer bank.
      return [];
    } finally {
      clearTimeout(timeout);
    }
  }

  async function showAfterAnswer(timedOut = false) {
    if (showingReveal || processingAnswer) return;
    const input = $('answerInput');
    const typed = input.value.trim();
    const prompt = typeof prompts !== 'undefined'
      ? prompts.find(item => item.text === $('promptText').textContent)
      : null;

    if (!timedOut && typed && prompt) {
      processingAnswer = true;
      $('submitButton').disabled = true;
      let match = closestAnswer(typed, prompt.answers);

      // Ask the optional server-side AI for more plausible answers when the local bank misses.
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
        if (input.disabled && clean(typed) !== clean(match)) {
          $('feedbackAnswer').textContent = `Accepted: “${match}” (corrected from “${typed}”)`;
        }
      } else {
        // Leave the normal game validation/retry flow in charge when there is no confident match.
        originalSubmit(timedOut);
      }
      processingAnswer = false;
    } else {
      originalSubmit(timedOut);
    }

    if (!input.disabled) return;
    showingReveal = true;
    const number = Number(($('promptNumber').textContent.match(/\d+/) || [1])[0]);
    const progress = Math.min(1, number / 7);
    document.documentElement.style.setProperty('--depth-progress', progress);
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
    }, 1550);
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

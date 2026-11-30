(() => {
  const $ = id => document.getElementById(id);
  const originalSubmit = window.submitAnswer;
  const originalNext = window.nextPrompt;
  const form = $('answerForm');
  if (typeof originalSubmit !== 'function' || typeof originalNext !== 'function' || !form) return;

  let revealTimer = null;
  let showingReveal = false;

  function showAfterAnswer(timedOut = false) {
    if (showingReveal) return;
    originalSubmit(timedOut);

    // Invalid guesses keep the answer form active so the player can retry.
    if (!$('answerInput').disabled) return;

    showingReveal = true;
    const number = Number(($('promptNumber').textContent.match(/\d+/) || [1])[0]);
    const progress = Math.min(1, number / 7);
    document.documentElement.style.setProperty('--depth-progress', progress);

    // Remove the question and answer UI completely while the fish dives.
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

  // Cover both form submissions and timer expiration with the same reveal flow.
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

(() => {
  const $ = id => document.getElementById(id);
  const originalSubmit = window.submitAnswer;
  const originalNext = window.nextPrompt;
  if (typeof originalSubmit !== "function" || typeof originalNext !== "function") return;

  window.submitAnswer = function (timedOut = false) {
    originalSubmit(timedOut);

    // Invalid/empty guesses leave the input enabled so the player can retry.
    if (!$('answerInput').disabled) return;

    const number = Number(($('promptNumber').textContent.match(/\d+/) || [1])[0]);
    const progress = Math.min(1, number / 7);
    document.documentElement.style.setProperty('--depth-progress', progress);

    $('answerCard').classList.add('hidden');
    $('answerReveal').classList.remove('hidden');
    $('diveWaiting').classList.remove('hidden');
    $('pickResult').classList.add('hidden');

    const tier = $('tierBadge').textContent;
    const points = $('earnedPoints').textContent;
    const feedback = $('feedbackAnswer').textContent;
    const answerText = timedOut ? 'Time ran out—no answer this time.' : feedback.replace(/^Accepted:\s*/i, '');

    // Let the fish reach its new depth before revealing the scoring pick.
    window.setTimeout(() => {
      $('diveWaiting').classList.add('hidden');
      $('revealTier').textContent = tier;
      $('revealPoints').textContent = points;
      $('revealAnswer').textContent = answerText;
      $('pickResult').classList.remove('hidden');
      $('revealContinue').onclick = originalNext;
    }, 1550);
  };
})();

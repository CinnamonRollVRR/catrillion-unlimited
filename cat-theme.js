(() => {
  const score = document.getElementById('liveScore');
  const result = document.getElementById('pickResult');
  const next = document.getElementById('revealContinue');
  if (!result || !score || !next) return;

  let total = result.querySelector('#totalDiveScore');
  if (!total) {
    total = document.createElement('p');
    total.id = 'totalDiveScore';
    total.setAttribute('aria-live', 'polite');
    total.style.cssText = 'margin:14px 0 4px;font-size:1.05rem;font-weight:900;color:#17364a;text-align:center;';
    const points = document.getElementById('revealPoints');
    (points || result).insertAdjacentElement('afterend', total);
  }

  const refreshScore = () => {
    total.textContent = `TOTAL SCORE: ${score.textContent.trim()} pts`;
    next.textContent = 'Next prompt →';
  };
  refreshScore();
  new MutationObserver(refreshScore).observe(score, { childList: true, characterData: true, subtree: true });
  new MutationObserver(refreshScore).observe(result, { attributes: true, attributeFilter: ['class'] });
})();

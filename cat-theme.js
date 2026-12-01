(() => {
  const catMarkup = `<svg class="pixel-cat-svg" viewBox="0 0 32 24" aria-hidden="true" focusable="false"><g shape-rendering="crispEdges">
    <rect x="1" y="14" width="5" height="3" fill="#10171b"/><rect x="3" y="11" width="5" height="5" fill="#10171b"/><rect x="6" y="12" width="4" height="5" fill="#d8aa7e"/><rect x="4" y="14" width="3" height="3" fill="#d8aa7e"/>
    <rect x="7" y="2" width="6" height="3" fill="#10171b"/><rect x="6" y="4" width="3" height="5" fill="#10171b"/><rect x="20" y="2" width="6" height="3" fill="#10171b"/><rect x="24" y="4" width="3" height="5" fill="#10171b"/><rect x="7" y="6" width="19" height="11" fill="#10171b"/>
    <rect x="8" y="5" width="17" height="12" fill="#f4dfbd"/><rect x="10" y="16" width="13" height="6" fill="#10171b"/><rect x="11" y="17" width="11" height="5" fill="#f4dfbd"/><rect x="8" y="3" width="5" height="3" fill="#d8aa7e"/><rect x="20" y="3" width="5" height="3" fill="#d8aa7e"/><rect x="9" y="4" width="2" height="4" fill="#ed9e9e"/><rect x="22" y="4" width="2" height="4" fill="#ed9e9e"/>
    <rect x="11" y="9" width="3" height="3" fill="#10171b"/><rect x="19" y="9" width="3" height="3" fill="#10171b"/><rect x="12" y="10" width="1" height="1" fill="#fff"/><rect x="20" y="10" width="1" height="1" fill="#fff"/><rect x="14" y="12" width="5" height="2" fill="#d5b28a"/><rect x="15" y="13" width="2" height="2" fill="#10171b"/><rect x="11" y="20" width="3" height="3" fill="#d8aa7e"/><rect x="19" y="20" width="3" height="3" fill="#d8aa7e"/><rect x="13" y="21" width="7" height="2" fill="#10171b"/><rect x="27" y="16" width="4" height="3" fill="#10171b"/><rect x="29" y="14" width="3" height="3" fill="#d8aa7e"/>
  </g></svg>`;

  const $ = id => document.getElementById(id);
  document.title = 'Catrillion';
  const logo = document.querySelector('.logo');
  if (logo) logo.innerHTML = '<span>C</span> CATRILLION';

  ['diver', 'sideFish'].forEach(id => {
    const cat = $(id);
    if (!cat) return;
    cat.innerHTML = catMarkup;
    cat.setAttribute('aria-label', 'Pixel cat diving down');
    cat.classList.add('is-pixel-cat');
  });

  const score = $('liveScore');
  const result = $('pickResult');
  const next = $('revealContinue');
  if (score && result && next) {
    let total = $('totalDiveScore');
    if (!total) {
      total = document.createElement('p');
      total.id = 'totalDiveScore';
      total.style.cssText = 'margin:14px 0 4px;font-size:1.05rem;font-weight:900;color:#17364a;text-align:center';
      ( $('revealPoints') || result ).insertAdjacentElement('afterend', total);
    }
    const refreshScore = () => {
      total.textContent = `TOTAL SCORE: ${score.textContent.trim()} pts`;
      next.textContent = 'Next prompt →';
    };
    refreshScore();
    new MutationObserver(refreshScore).observe(score, { childList: true, characterData: true, subtree: true });
  }
})();

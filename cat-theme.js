(() => {
  const catMarkup = '<svg class="pixel-cat-svg" viewBox="0 0 32 24" aria-hidden="true" focusable="false"><g shape-rendering="crispEdges"><!-- stepped pixel tail -->
    <rect x="1" y="14" width="4" height="3" fill="#111315"/><rect x="3" y="11" width="4" height="4" fill="#111315"/><rect x="6" y="12" width="4" height="5" fill="#111315"/><rect x="4" y="14" width="3" height="3" fill="#92705e"/><rect x="6" y="12" width="3" height="4" fill="#92705e"/>
    <!-- ears and head outline --> <rect x="7" y="1" width="6" height="3" fill="#111315"/><rect x="6" y="3" width="2" height="5" fill="#111315"/><rect x="21" y="1" width="6" height="3" fill="#111315"/><rect x="26" y="3" width="2" height="5" fill="#111315"/><rect x="7" y="6" width="20" height="11" fill="#111315"/>
    <!-- face and body --> <rect x="8" y="5" width="18" height="11" fill="#f2f1eb"/><rect x="10" y="16" width="14" height="7" fill="#111315"/><rect x="11" y="17" width="12" height="5" fill="#f2f1eb"/><rect x="8" y="3" width="4" height="3" fill="#98715f"/><rect x="22" y="3" width="4" height="3" fill="#98715f"/><rect x="9" y="4" width="2" height="4" fill="#e58b82"/><rect x="23" y="4" width="2" height="4" fill="#e58b82"/>
    <!-- cheeks, eyes, tiny smile, paws --> <rect x="8" y="10" width="2" height="2" fill="#d5c9c3"/><rect x="24" y="10" width="2" height="2" fill="#d5c9c3"/><rect x="11" y="9" width="3" height="3" fill="#111315"/><rect x="20" y="9" width="3" height="3" fill="#111315"/><rect x="15" y="12" width="2" height="1" fill="#111315"/><rect x="16" y="13" width="2" height="1" fill="#111315"/><rect x="11" y="20" width="3" height="3" fill="#d5c9c3"/><rect x="20" y="20" width="3" height="3" fill="#d5c9c3"/>
  </g></svg>';
  const $ = id => document.getElementById(id);
  document.title = 'Catrillion';
  const logo = document.querySelector('.logo');
  if (logo) logo.innerHTML = '<span>C</span> CATRILLION';
  ['diver', 'sideFish'].forEach(id => {
    const fish = $(id);
    if (!fish) return;
    fish.innerHTML = catMarkup;
    fish.setAttribute('aria-label', 'Pixel cat diving down');
  });

  // A little pixel companion bobs around over every answer reveal.
  const reveal = $('answerReveal');
  if (reveal) {
    const observer = new MutationObserver(() => {
      if (reveal.classList.contains('hidden')) return;
      reveal.querySelector('.floating-answer-cat')?.remove();
      const cat = document.createElement('div');
      cat.className = 'floating-answer-cat';
      cat.setAttribute('aria-hidden', 'true');
      cat.innerHTML = catMarkup;
      reveal.appendChild(cat);
    });
    observer.observe(reveal, { attributes: true, attributeFilter: ['class'] });
  }
})();

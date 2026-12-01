(() => {
  const heading = document.querySelector('.hero-slogan');
  if (!heading) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  heading.setAttribute('aria-label', 'Serious about play.');
  const colours = ['#dc2377', '#087f96', '#633bc1'];
  let count = 0;
  heading.querySelectorAll('.slogan-serious,.slogan-about,em').forEach(word => {
    const text = word.textContent;
    word.textContent = '';
    word.setAttribute('aria-hidden', 'true');
    [...text].forEach(char => {
      const letter = document.createElement('span');
      letter.className = 'slogan-letter';
      letter.textContent = char;
      const colour = colours[count++ % colours.length];
      let active;
      const bounce = () => {
        active?.cancel();
        if (reduced.matches) {
          letter.style.color = colour;
          return;
        }
        active = letter.animate([
          {transform:'translateY(0) rotate(0deg)', color:'inherit'},
          {transform:'translateY(-.23em) rotate(-7deg)', color:colour, offset:.34},
          {transform:'translateY(.035em) rotate(3deg)', color:colour, offset:.68},
          {transform:'translateY(-.04em) rotate(-1deg)', color:colour, offset:.84},
          {transform:'translateY(0) rotate(0deg)', color:'inherit'}
        ], {duration:650, easing:'cubic-bezier(.2,.7,.3,1)'});
      };
      letter.addEventListener('pointerenter', bounce);
      letter.addEventListener('pointerdown', bounce);
      letter.addEventListener('pointerleave', () => { if(reduced.matches) letter.style.color = ''; });
      word.append(letter);
    });
  });
})();

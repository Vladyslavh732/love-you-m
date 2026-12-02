(() => {
  const starField = document.getElementById('stars');
  let seed = 37;
  const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

  for (let i = 0; i < 115; i++) {
    const s = document.createElement('i');
    s.className = 'star';
    s.style.left = rand() * 100 + '%';
    s.style.top = rand() * 100 + '%';
    s.style.setProperty('--dur', (2 + rand() * 4) + 's');
    s.style.animationDelay = (-rand() * 5) + 's';
    starField.appendChild(s);
  }

  const letter = document.getElementById('letter');
  const letterButton = document.getElementById('letterButton');

  letterButton.addEventListener('click', () => {
    letter.classList.toggle('open');
    const isOpen = letter.classList.contains('open');
    letterButton.textContent = isOpen ? 'Закрыть послание ♡' : 'Открыть послание ♡';

    if (isOpen) {
      letter.scrollIntoView({ behavior: 'smooth', block: 'center' });
      for (let i = 0; i < 15; i++) {
        const h = document.createElement('span');
        h.className = 'heart';
        h.textContent = i % 2 ? '♡' : '✧';
        h.style.left = (15 + rand() * 70) + '%';
        h.style.top = (65 + rand() * 25) + '%';
        h.style.fontSize = (14 + rand() * 19) + 'px';
        document.body.appendChild(h);
        setTimeout(() => h.remove(), 3600);
      }
    }
  });
})();

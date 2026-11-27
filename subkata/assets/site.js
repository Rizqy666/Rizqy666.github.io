(() => {
  const caption = document.getElementById('caption');
  const langLabel = document.getElementById('lang-label');
  const emojiLabel = document.getElementById('emoji-label');
  if (!caption || !langLabel || !emojiLabel) return;

  const samples = [
    { text: 'Halo ini subtitle realtime dari SubKata', lang: 'ID → ID', emoji: '😂' },
    { text: 'Wah keren, langsung ke OBS tanpa server', lang: 'ID → ID', emoji: '🤩' },
    { text: 'Mic dan musik masuk bareng, tetap rapi', lang: 'ID → ID', emoji: '♪' },
    { text: 'Hello, this caption is translated locally', lang: 'ID → EN', emoji: '✨' },
  ];

  let sample = 0;
  let word = 0;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function render() {
    const current = samples[sample];
    const words = current.text.split(' ');
    const fragment = document.createDocumentFragment();
    words.forEach((text, index) => {
      const span = document.createElement('span');
      span.className = index === word ? 'word active' : 'word';
      span.textContent = text;
      fragment.appendChild(span);
    });
    caption.replaceChildren(fragment);
    langLabel.textContent = current.lang;
    emojiLabel.textContent = current.emoji;
  }

  render();
  if (reduce) return;

  window.setInterval(() => {
    const words = samples[sample].text.split(' ');
    word += 1;
    if (word >= words.length) {
      sample = (sample + 1) % samples.length;
      word = 0;
    }
    render();
  }, 520);
})();

(() => {
  const root = document.documentElement;
  const toggle = document.querySelector('[data-theme-toggle]');
  if (!toggle) return;

  const read = () => {
    try { return localStorage.getItem('subkata-theme'); } catch { return null; }
  };
  const write = (value) => {
    try { localStorage.setItem('subkata-theme', value); } catch { /* abaikan */ }
  };
  const apply = (theme) => {
    root.dataset.theme = theme;
    const light = theme === 'light';
    toggle.textContent = light ? '☀️ Terang' : '🌙 Gelap';
    toggle.setAttribute('aria-pressed', String(light));
    toggle.setAttribute('aria-label', light ? 'Ganti ke tema gelap' : 'Ganti ke tema terang');
  };

  apply(read() === 'light' ? 'light' : 'dark');
  toggle.addEventListener('click', () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    apply(next);
    write(next);
  });
})();

(() => {
  const stage = document.querySelector('.stage');
  const caption = document.getElementById('caption');
  const langLabel = document.getElementById('lang-label');
  const emojiLabel = document.getElementById('emoji-label');
  if (!stage || !caption || !langLabel || !emojiLabel) return;

  const samples = {
    id: [
      { text: 'Halo ini subtitle realtime dari SubKata', label: 'ID → ID', emoji: '😂' },
      { text: 'Wah keren, langsung ke OBS tanpa server', label: 'ID → ID', emoji: '🤩' },
      { text: 'Mic dan musik masuk bareng, tetap rapi', label: 'ID → ID', emoji: '♪' },
      { text: 'Hotkey jalan walau game yang fokus', label: 'ID → ID', emoji: '⚡' },
    ],
    en: [
      { text: 'Hello, this caption is translated locally', label: 'ID → EN', emoji: '✨' },
      { text: 'No server, no upload, just your own PC', label: 'ID → EN', emoji: '🔒' },
      { text: 'Mic and browser audio become one clean line', label: 'ID → EN', emoji: '🎧' },
    ],
  };

  let lang = 'id';
  let style = 'neon';
  let sample = 0;
  let word = 0;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function current() {
    return samples[lang][sample % samples[lang].length];
  }

  function render() {
    const active = current();
    const words = active.text.split(' ');
    const fragment = document.createDocumentFragment();
    words.forEach((text, index) => {
      if (index) fragment.appendChild(document.createTextNode(' '));
      const span = document.createElement('span');
      span.className = index === word ? 'word active' : 'word';
      span.textContent = text;
      fragment.appendChild(span);
    });
    caption.replaceChildren(fragment);
    langLabel.textContent = active.label;
    emojiLabel.textContent = active.emoji;
    stage.dataset.style = style;
  }

  function bindControls(selector, attribute, apply) {
    document.querySelectorAll(selector).forEach((button) => {
      button.addEventListener('click', () => {
        apply(button.getAttribute(attribute));
        document.querySelectorAll(selector).forEach((other) => {
          const on = other === button;
          other.classList.toggle('active', on);
          other.setAttribute('aria-pressed', String(on));
        });
        render();
      });
    });
  }

  bindControls('[data-demo-style]', 'data-demo-style', (value) => {
    style = value === 'komik' ? 'komik' : 'neon';
  });
  bindControls('[data-demo-lang]', 'data-demo-lang', (value) => {
    lang = value === 'en' ? 'en' : 'id';
    sample = 0;
    word = 0;
  });

  render();
  if (reduce) return;

  window.setInterval(() => {
    const words = current().text.split(' ');
    word += 1;
    if (word >= words.length) {
      sample = (sample + 1) % samples[lang].length;
      word = 0;
    }
    render();
  }, 520);
})();

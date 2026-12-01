const switcher = document.querySelector('.language');
const saved = (() => { try { return localStorage.getItem('neosay-language'); } catch { return null; } })();
function setLanguage(language) {
  const lang = language === 'en' ? 'en' : 'ru';
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-ru][data-en]').forEach(element => { element.textContent = element.dataset[lang]; });
  switcher.textContent = lang === 'ru' ? 'EN' : 'RU';
  switcher.setAttribute('aria-label', lang === 'ru' ? 'Switch to English' : 'Переключить на русский');
  try { localStorage.setItem('neosay-language', lang); } catch {}
}
switcher.addEventListener('click', () => setLanguage(document.documentElement.lang === 'ru' ? 'en' : 'ru'));
if (saved === 'en') setLanguage(saved);
document.querySelector('#year').textContent = new Date().getFullYear();

// A little backstage terminal, reachable by pointer, touch or keyboard.
const dialog = document.querySelector('.agent-dialog');
const terminal = document.querySelector('.terminal-body');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let currentAgent = 'codex';
let secretBuffer = '';
const scripts = {
  ru: {
    codex: ['$ codex "чуть поправь отступ"', '→ Читаю README. На всякий случай ещё раз.', '→ Отступ поправлен. Архитектура пережила.', '✓ +1 −1 · Можно идти спать.'],
    claude: ['$ claude "только не переписывай всё"', '✳ Думаю…', '→ У меня есть план из 47 пунктов.', '→ Ладно. Один отступ. Ты прав.', '✓ Контекст почти закончился, отступ идеален.']
  },
  en: {
    codex: ['$ codex "just fix the spacing"', '→ Reading README. Once more, to be sure.', '→ Spacing fixed. Architecture survived.', '✓ +1 −1 · Time to get some sleep.'],
    claude: ['$ claude "please don’t rewrite everything"', '✳ Thinking…', '→ I have a 47-step plan.', '→ Fine. One margin. You were right.', '✓ Context almost full. Spacing immaculate.']
  }
};
function renderAgent(agent) {
  currentAgent = agent;
  document.querySelectorAll('[data-agent]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.agent === agent)));
  const language = document.documentElement.lang === 'en' ? 'en' : 'ru';
  terminal.replaceChildren(...scripts[language][agent].map((text, index) => {
    const line = document.createElement('p');
    line.className = 'terminal-line';
    line.style.setProperty('--delay', `${reducedMotion.matches ? 0 : index * 280}ms`);
    line.textContent = text;
    return line;
  }));
}
function openTerminal(agent = currentAgent) {
  renderAgent(agent);
  if (!dialog.open) dialog.showModal();
}
document.querySelectorAll('.secret-trigger').forEach(button => button.addEventListener('click', () => openTerminal()));
document.querySelector('.terminal-close').addEventListener('click', () => dialog.close());
document.querySelectorAll('[data-agent]').forEach(button => button.addEventListener('click', () => renderAgent(button.dataset.agent)));
dialog.addEventListener('click', event => { if (event.target === dialog) { const bounds = dialog.getBoundingClientRect(); if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close(); } });
switcher.addEventListener('click', () => { if (dialog.open) renderAgent(currentAgent); });
document.addEventListener('keydown', event => {
  if (event.ctrlKey || event.metaKey || event.altKey || /INPUT|TEXTAREA|SELECT/.test(event.target.tagName) || event.target.isContentEditable) return;
  if (event.key.length !== 1) { secretBuffer = ''; return; }
  secretBuffer = (secretBuffer + event.key.toLowerCase()).slice(-8);
  if (secretBuffer.endsWith('codex')) { openTerminal('codex'); secretBuffer = ''; }
  if (secretBuffer.endsWith('claude')) { openTerminal('claude'); secretBuffer = ''; }
});
if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
  }), { threshold: 0.08 });
  document.querySelectorAll('.project, .about, .contact').forEach(element => { element.classList.add('reveal-ready'); observer.observe(element); });
  reducedMotion.addEventListener('change', event => { if (event.matches) { observer.disconnect(); document.querySelectorAll('.reveal-ready').forEach(element => element.classList.add('is-visible')); } });
}
if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
  document.querySelectorAll('.project-art').forEach(art => {
    let frame;
    art.addEventListener('pointermove', event => {
      if (reducedMotion.matches) return;
      cancelAnimationFrame(frame);
      const bounds = art.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      frame = requestAnimationFrame(() => { art.style.setProperty('--tilt-x', `${x * 8}deg`); art.style.setProperty('--tilt-y', `${-y * 8}deg`); });
    });
    art.addEventListener('pointerleave', () => { cancelAnimationFrame(frame); art.style.removeProperty('--tilt-x'); art.style.removeProperty('--tilt-y'); });
  });
}

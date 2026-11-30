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

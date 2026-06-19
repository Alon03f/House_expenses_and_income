/* Shared UI behavior: mobile menu, dark mode, and hiding header on scroll. */
const header = document.getElementById('siteHeader');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const themeToggle = document.getElementById('themeToggle');
let lastScrollY = window.scrollY;

menuToggle?.addEventListener('click', () => navLinks.classList.toggle('open'));

function applyTheme() {
  const state = getState();
  document.documentElement.dataset.theme = state.user.darkMode ? 'dark' : 'light';
  if (themeToggle) themeToggle.textContent = state.user.darkMode ? 'מצב יום' : 'מצב לילה';
}

themeToggle?.addEventListener('click', () => {
  const state = getState();
  state.user.darkMode = !state.user.darkMode;
  saveState(state);
  applyTheme();
});

window.addEventListener('scroll', () => {
  const current = window.scrollY;
  if (current > lastScrollY && current > 120) header.classList.add('hidden');
  if (current < lastScrollY - 8 || current < 20) header.classList.remove('hidden');
  lastScrollY = current;
});

applyTheme();

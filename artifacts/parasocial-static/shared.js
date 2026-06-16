// Storage helpers
const PS = {
  get: (key, def) => { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : def; } catch { return def; } },
  set: (key, val) => { localStorage.setItem(key, JSON.stringify(val)); },
};

// Highlight active nav link
document.addEventListener('DOMContentLoaded', () => {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a[data-nav]').forEach(a => {
    if (a.getAttribute('href') === page) {
      a.classList.add('!text-[#004a77]', '!font-bold');
    }
  });
});

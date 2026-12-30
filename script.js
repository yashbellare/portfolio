document.documentElement.classList.add('js');

// Mobile menu
const menuBtn = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');
const setMenu = open => {
  menu.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
};
menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// Work filters
const filters = document.querySelector('.filters');
const cards = document.querySelectorAll('.card');
filters.hidden = false;
filters.addEventListener('click', e => {
  const btn = e.target.closest('button');
  if (!btn) return;
  const f = btn.dataset.filter;
  filters.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b === btn));
  cards.forEach(c => {
    c.hidden = f !== 'all' && !c.dataset.tags.split(' ').includes(f);
    c.classList.add('in');
  });
});

// Fade sections in as they scroll into view
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }), { threshold: 0.1 });
  reveals.forEach(el => io.observe(el));
} else {
  reveals.forEach(el => el.classList.add('in'));
}

document.getElementById('year').textContent = new Date().getFullYear();

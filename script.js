const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {threshold: 0.12});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const filters = document.querySelectorAll('.filter');
const search = document.getElementById('carSearch');
const cards = [...document.querySelectorAll('.car-card')];
let currentFilter = 'all';
function filterCars() {
  const term = search.value.trim().toLowerCase();
  let shown = 0;
  cards.forEach(card => {
    const matchesType = currentFilter === 'all' || card.dataset.type === currentFilter;
    const matchesName = card.dataset.name.toLowerCase().includes(term);
    card.hidden = !(matchesType && matchesName);
    if (!card.hidden) shown++;
  });
  document.getElementById('emptyState').hidden = shown !== 0;
}
filters.forEach(btn => btn.addEventListener('click', () => {
  filters.forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  currentFilter = btn.dataset.filter;
  filterCars();
}));
search.addEventListener('input', filterCars);

document.querySelectorAll('.save-car').forEach(btn => btn.addEventListener('click', () => {
  btn.classList.toggle('saved');
  btn.textContent = btn.classList.contains('saved') ? '♥' : '♡';
}));
document.querySelectorAll('.car-link').forEach(link => link.addEventListener('click', () => {
  const subject = document.querySelector('select[name="subject"]');
  subject.value = 'مشاوره خرید خودرو';
  document.querySelector('textarea[name="message"]').value = `درباره خودروی ${link.dataset.car} اطلاعات می‌خواهم.`;
}));
const topButton = document.querySelector('.back-top');
window.addEventListener('scroll', () => topButton.classList.toggle('show', window.scrollY > 500));
topButton.addEventListener('click', () => window.scrollTo({top: 0, behavior: 'smooth'}));

document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();
  const note = document.getElementById('formNote');
  note.textContent = 'فرم نمایشی با موفقیت بررسی شد. برای ارسال واقعی درخواست‌ها، باید راه ارتباطی مجموعه به سایت متصل شود.';
  note.style.color = '#e52c36';
});

const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => nav.classList.toggle('open'));
document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) entry.target.classList.add('visible');
}), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const modal = document.querySelector('.modal');
const modalTitle = document.querySelector('.modal-box h2');
const modalCopy = document.querySelector('.modal-copy');
document.querySelectorAll('.project').forEach(project => project.addEventListener('click', () => {
  modalTitle.textContent = project.dataset.title;
  modalCopy.textContent = project.dataset.copy;
  modal.classList.add('show');
  modal.setAttribute('aria-hidden', 'false');
}));
function closeModal(){ modal.classList.remove('show'); modal.setAttribute('aria-hidden', 'true'); }
document.querySelector('.close').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if(e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeModal(); });

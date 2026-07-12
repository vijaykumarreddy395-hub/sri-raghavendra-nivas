const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
menuButton.addEventListener('click', () => { const open = menuButton.getAttribute('aria-expanded') === 'true'; menuButton.setAttribute('aria-expanded', String(!open)); navLinks.classList.toggle('open', !open); document.body.classList.toggle('menu-open', !open); });
document.querySelectorAll('.nav-links a').forEach(link => link.addEventListener('click', () => { navLinks.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false'); document.body.classList.remove('menu-open'); }));
const lightbox = document.querySelector('.lightbox'), lightboxImage = lightbox.querySelector('img'), caption = lightbox.querySelector('.lightbox-caption');
document.querySelectorAll('.gallery-item').forEach(item => item.addEventListener('click', () => { const image = item.querySelector('img'); lightboxImage.src = item.dataset.full; lightboxImage.alt = image.alt; caption.textContent = image.alt; lightbox.classList.add('visible'); lightbox.setAttribute('aria-hidden', 'false'); document.body.classList.add('lightbox-open'); lightbox.querySelector('button').focus(); }));
function closeLightbox() { lightbox.classList.remove('visible'); lightbox.setAttribute('aria-hidden', 'true'); document.body.classList.remove('lightbox-open'); }
lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox); lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); }); document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });
document.querySelector('#year').textContent = new Date().getFullYear();

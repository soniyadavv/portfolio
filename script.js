/* =============================================
   SONI YADAV PORTFOLIO — script.js
   ============================================= */

/* ── Custom Cursor ── */
const cursor    = document.getElementById('cursor');
const cursorRing = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top  = my + 'px';
});

// Ring follows with lag
function animRing() {
  rx += (mx - rx) * 0.13;
  ry += (my - ry) * 0.13;
  cursorRing.style.left = rx + 'px';
  cursorRing.style.top  = ry + 'px';
  requestAnimationFrame(animRing);
}
animRing();

// Grow cursor on interactive elements
document.querySelectorAll('a, button, .gallery-item, .project-card, .contact-btn').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.width     = '18px';
    cursor.style.height    = '18px';
    cursor.style.opacity   = '0.5';
    cursorRing.style.width  = '52px';
    cursorRing.style.height = '52px';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.width     = '10px';
    cursor.style.height    = '10px';
    cursor.style.opacity   = '1';
    cursorRing.style.width  = '34px';
    cursorRing.style.height = '34px';
  });
});


/* ── Nav: darken on scroll ── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
});


/* ── Scroll reveal ── */
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      // optional: stop observing after reveal
      // revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

reveals.forEach(r => revealObserver.observe(r));


/* ── Lightbox ── */
const lightbox     = document.getElementById('lightbox');
const lightboxImg  = document.getElementById('lightboxImg');
const closeBtn     = document.getElementById('lightboxClose');
const prevBtn      = document.getElementById('lightboxPrev');
const nextBtn      = document.getElementById('lightboxNext');

// Collect all gallery images
const galleryItems = [...document.querySelectorAll('.gallery-item img')];
let currentIndex = 0;

function openLightbox(index) {
  currentIndex = index;
  lightboxImg.src = galleryItems[index].src;
  lightboxImg.alt = galleryItems[index].alt;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

function showPrev() {
  currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
  lightboxImg.src = galleryItems[currentIndex].src;
  lightboxImg.alt = galleryItems[currentIndex].alt;
}

function showNext() {
  currentIndex = (currentIndex + 1) % galleryItems.length;
  lightboxImg.src = galleryItems[currentIndex].src;
  lightboxImg.alt = galleryItems[currentIndex].alt;
}

// Attach click to each gallery item
document.querySelectorAll('.gallery-item').forEach((item, i) => {
  item.addEventListener('click', () => openLightbox(i));
});

closeBtn.addEventListener('click', closeLightbox);
prevBtn.addEventListener('click', showPrev);
nextBtn.addEventListener('click', showNext);

// Click backdrop to close
lightbox.addEventListener('click', e => {
  if (e.target === lightbox) closeLightbox();
});

// Keyboard navigation
document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape')    closeLightbox();
  if (e.key === 'ArrowLeft')  showPrev();
  if (e.key === 'ArrowRight') showNext();
});
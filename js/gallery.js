'use strict';

const works = document.querySelector('.works');
const gallery = document.querySelector('#gallery');
const remaining = document.querySelector('#remaining-works');
const allWorks = document.querySelector('.all-works');
const links = [...works.querySelectorAll('.gallery a')];

gallery.classList.add('preview');
const expandedKey = 'svistova-works-expanded';

function setExpanded(expanded) {
  remaining.classList.toggle('is-collapsed', !expanded);
  allWorks.setAttribute('aria-expanded', String(expanded));
  allWorks.textContent = expanded ? 'Свернуть работы' : 'Все работы';
}

try {
  setExpanded(localStorage.getItem(expandedKey) === 'true');
} catch {
  setExpanded(false);
}

allWorks.hidden = false;
allWorks.addEventListener('click', () => {
  const expanded = allWorks.getAttribute('aria-expanded') !== 'true';
  setExpanded(expanded);
  try {
    localStorage.setItem(expandedKey, String(expanded));
  } catch {
    // The control still works when storage is disabled.
  }
});

if (window.gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  window.gsap.from('.hero h1, .hero p', {
    opacity: 0,
    y: 14,
    duration: 0.65,
    stagger: 0.12,
    clearProps: 'transform,opacity'
  });
}

const viewer = document.querySelector('.viewer');
const preview = viewer.querySelector('img');
const caption = viewer.querySelector('figcaption');
let current = 0;

function showWork(index) {
  current = (index + links.length) % links.length;
  const link = links[current];
  const description = link.querySelector('img').alt;
  preview.src = link.href;
  preview.alt = description;
  caption.textContent = `${description} · ${current + 1} / ${links.length}`;
}

works.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  showWork(links.indexOf(link));
  viewer.showModal();
});

viewer.querySelector('.close').addEventListener('click', () => viewer.close());
viewer.querySelector('.prev').addEventListener('click', () => showWork(current - 1));
viewer.querySelector('.next').addEventListener('click', () => showWork(current + 1));
viewer.addEventListener('keydown', event => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  showWork(current + (event.key === 'ArrowLeft' ? -1 : 1));
});
viewer.addEventListener('click', event => {
  if (event.target !== viewer) return;
  const bounds = viewer.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) {
    viewer.close();
  }
});

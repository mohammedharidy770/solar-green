
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');

if (burger && navLinks) {
  burger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

const currentPage = window.location.pathname.split('/').pop();
const navItems = document.querySelectorAll('.nav-links a');

navItems.forEach((item) => {
  const linkPage = item.getAttribute('href');
  if (linkPage === currentPage) {
    item.classList.add('active');
  }
});

const animatedElements = document.querySelectorAll(
  '.hero-content, .hero-card, .section-title, .card, .feature, .timeline-item, .gallery figure, .cta'
);

animatedElements.forEach((element) => {
  element.classList.add('reveal');
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

animatedElements.forEach((element) => observer.observe(element));
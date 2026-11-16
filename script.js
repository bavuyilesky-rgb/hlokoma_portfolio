// 1. Full-Screen Drawer Menu Toggle
function toggleMenu() {
  const menu = document.getElementById('fullMenu');
  if (!menu) return;
  menu.classList.toggle('open');
  document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : 'auto';
}

// 2. Scroll-Reveal Animation Observer
document.addEventListener('DOMContentLoaded', () => {
  const revealElements = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach((el) => observer.observe(el));
  initClock();
});

// 3. Accordion FAQ Toggle
function toggleFAQ(button) {
  const item = button.parentElement;
  item.classList.toggle('open');
  const icon = button.querySelector('.faq-icon');
  if (icon) {
    icon.innerText = item.classList.contains('open') ? '−' : '+';
  }
}

// 4. Real-Time Live Digital Clock
function initClock() {
  const clockEl = document.getElementById('liveClock');
  if (clockEl) {
    const now = new Date();
    clockEl.innerText = now.toLocaleTimeString();
  }
}
setInterval(initClock, 1000);

// 5. Interactive Gallery Slideshow
let currentSlideIndex = 0;
function changeSlide(direction) {
  const slides = document.querySelectorAll('.slide');
  if (!slides.length) return;
  slides[currentSlideIndex].classList.remove('active');
  currentSlideIndex = (currentSlideIndex + direction + slides.length) % slides.length;
  slides[currentSlideIndex].classList.add('active');
}

// 6. Interactive Collaboration Scope Switcher (No money values)
function switchScope(mode) {
  const buildBtn = document.getElementById('tabBuild');
  const partnerBtn = document.getElementById('tabPartner');
  const titleEl = document.getElementById('scopeTitle');
  const subEl = document.getElementById('scopeSubtitle');
  const descEl = document.getElementById('scopeDesc');
  if (!buildBtn || !partnerBtn || !titleEl || !subEl || !descEl) return;

  if (mode === 'build') {
    buildBtn.style.background = 'var(--text-dark)';
    buildBtn.style.color = '#fff';
    partnerBtn.style.background = 'transparent';
    partnerBtn.style.color = 'var(--text-dark)';
    titleEl.innerText = 'FULL-STACK PRODUCT BUILD';
    subEl.innerText = 'End-to-End Engineering';
    descEl.innerText = 'Includes responsive UI/UX design, e-commerce store setup (like Hooked By Lina), database architecture, and deployment.';
  } else {
    partnerBtn.style.background = 'var(--text-dark)';
    partnerBtn.style.color = '#fff';
    buildBtn.style.background = 'transparent';
    buildBtn.style.color = 'var(--text-dark)';
    titleEl.innerText = 'TECHNICAL & DATA COLLABORATION';
    subEl.innerText = 'Team & Research Sprints';
    descEl.innerText = 'Open for software engineering roles, hackathon teams, Python data analytics pipelines, and system upgrades.';
  }
}

// 7. Contact Form Validation
function handleFormSubmit(event) {
  event.preventDefault();
  const name = document.getElementById('senderName').value.trim();
  const email = document.getElementById('senderEmail').value.trim();
  const msg = document.getElementById('senderMsg').value.trim();
  const feedback = document.getElementById('formFeedback');

  if (!name || !email || !msg) {
    feedback.innerText = 'Please fill in all required fields before submitting.';
    feedback.style.color = '#dc2626';
    return;
  }

  feedback.innerText = `Thank you, ${name}! Your message has been sent to Hlokoma.`;
  feedback.style.color = '#16a34a';
  document.getElementById('contactForm').reset();
}
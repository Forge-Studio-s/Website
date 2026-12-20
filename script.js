const navLinks = document.querySelectorAll('.nav-links a');

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.forEach((item) => item.classList.remove('active'));
    link.classList.add('active');
  });
});

const revealTargets = document.querySelectorAll('.project-card, .studio-panel, .cta');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach((target) => {
    target.style.opacity = '0';
    target.style.transform = 'translateY(18px)';
    target.style.transition = 'opacity .55s ease, transform .55s ease';
    observer.observe(target);
  });

  const style = document.createElement('style');
  style.textContent = '.is-visible{opacity:1!important;transform:translateY(0)!important}.project-card.is-visible:hover{transform:translateY(-5px)!important}';
  document.head.appendChild(style);
}

// Untuk animasi scroll (opsional)
window.addEventListener('scroll', function() {
    const content = document.querySelector('.about-content');
    const contentPosition = content.getBoundingClientRect().top;
    const screenPosition = window.innerHeight / 1.5;
  
    if (contentPosition < screenPosition) {
      content.classList.add('visible');
    }
  });
  
  // Animasi fadeIn class
  document.querySelector('.about-content').classList.add('visible');
  
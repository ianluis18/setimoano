// Scroll suave ao clicar no menu
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const id = this.getAttribute('href');
    const section = document.querySelector(id);

    section.scrollIntoView({
      behavior: 'smooth'
    });
  });
});

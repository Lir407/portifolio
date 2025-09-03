
  // Menu de navegação com scroll suave
  document.querySelectorAll('.menu a').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const id = link.getAttribute('href');
      document.querySelector(id).scrollIntoView({
        behavior: 'smooth'
      });
    });
  });

  // Efeito de mostrar/ocultar em "Estudos" e "Idiomas"
  document.querySelectorAll('.hover-box').forEach(box => {
    box.addEventListener('click', () => {
      const texto = box.querySelector('.hover-text');
      texto.classList.toggle('ativo');
    });
  });
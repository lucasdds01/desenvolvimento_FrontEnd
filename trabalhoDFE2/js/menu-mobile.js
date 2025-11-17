class MenuMobile {
  constructor() {
    this.menuToggle = document.querySelector('.menu-toggle');
    this.menu = document.querySelector('.menu');
    this.inicializar();
  }

  inicializar() {
    if (this.menuToggle && this.menu) {
      this.menuToggle.addEventListener('click', () => this.toggleMenu());
      this.menuToggle.addEventListener('keydown', (e) => this.tecladoMenu(e));

      document.addEventListener('click', (e) => this.fecharMenuExterno(e));

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && this.menuToggle.getAttribute('aria-expanded') === 'true') {
          this.fecharMenu();
        }
      });
    }
  }

  toggleMenu() {
    const estaAberto = this.menuToggle.getAttribute('aria-expanded') === 'true';
    
    if (estaAberto) {
      this.fecharMenu();
    } else {
      this.abrirMenu();
    }
  }

  abrirMenu() {
    this.menuToggle.setAttribute('aria-expanded', 'true');
    this.menu.style.display = 'block';
    this.menu.focus();
  }

  fecharMenu() {
    this.menuToggle.setAttribute('aria-expanded', 'false');
    this.menu.style.display = 'none';
    this.menuToggle.focus();
  }

  fecharMenuExterno(e) {
    if (!this.menu.contains(e.target) && !this.menuToggle.contains(e.target)) {
      this.fecharMenu();
    }
  }

  tecladoMenu(e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      this.toggleMenu();
    }
  }
}

document.addEventListener('componenteCarregado', (e) => {
  if (e.detail.seletor === '#nav-container') {
    new MenuMobile();
  }
});

document.addEventListener('DOMContentLoaded', () => {
  if (document.querySelector('.menu-toggle')) {
    new MenuMobile();
  }
});
class InteracoesSite {
  constructor() {
    this.inicializar();
  }

  inicializar() {
    this.inicializarBusca();
    this.inicializarHoverProdutos();
    this.inicializarBotaoCardapio();
    this.inicializarWhatsApp();
    this.inicializarAnimações();
  }

  inicializarBusca() {
    const campoBusca = document.getElementById('campoBusca');
    const mensagemBusca = document.getElementById('mensagemBusca');

    if (campoBusca && mensagemBusca) {
      campoBusca.addEventListener('input', (e) => {
        const termo = e.target.value.trim();
        
        if (termo.length > 0) {
          mensagemBusca.textContent = `🔍 Procurando por: "${termo}"... Temos opções deliciosas!`;
          mensagemBusca.style.color = 'var(--cor-primaria)';
        } else {
          mensagemBusca.textContent = '';
        }
      });

      campoBusca.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          campoBusca.value = '';
          mensagemBusca.textContent = '';
          campoBusca.blur();
        }
      });
    }
  }

  inicializarHoverProdutos() {
    const produtos = document.querySelectorAll('.produto img');
    
    produtos.forEach(produto => {
      produto.addEventListener('mouseenter', (e) => {
        e.target.style.transform = 'scale(1.05)';
        e.target.style.transition = 'transform 0.3s ease';
      });

      produto.addEventListener('mouseleave', (e) => {
        e.target.style.transform = 'scale(1)';
      });

      produto.addEventListener('focus', (e) => {
        e.target.style.transform = 'scale(1.05)';
        e.target.style.outline = '3px solid var(--cor-destaque)';
      });

      produto.addEventListener('blur', (e) => {
        e.target.style.transform = 'scale(1)';
        e.target.style.outline = 'none';
      });
    });
  }

  inicializarBotaoCardapio() {
    const botaoCardapio = document.getElementById('botaoCardapio');
    const tituloPrincipal = document.getElementById('tituloPrincipal');

    if (botaoCardapio && tituloPrincipal) {
      botaoCardapio.addEventListener('click', (e) => {
        e.preventDefault();
        
        tituloPrincipal.textContent = '🍰 Cardápio Especial Carregado!';
        tituloPrincipal.style.color = 'var(--cor-destaque)';
        
        botaoCardapio.textContent = 'Cardápio Aberto ✓';
        botaoCardapio.style.backgroundColor = 'var(--cor-sucesso)';
        
        setTimeout(() => {
          tituloPrincipal.textContent = 'Doces artesanais com sabor de infância';
          tituloPrincipal.style.color = '';
          botaoCardapio.textContent = 'Ver Cardápio Completo';
          botaoCardapio.style.backgroundColor = '';
        }, 3000);
      });
    }
  }

  inicializarWhatsApp() {
    const linksWhatsApp = document.querySelectorAll('a[href*="wa.me"]');
    
    linksWhatsApp.forEach(link => {
      link.addEventListener('click', (e) => {
        console.log('📞 Clique no WhatsApp registrado');
      });
    });
  }

  inicializarAnimações() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.produto').forEach(produto => {
      produto.style.opacity = '0';
      produto.style.transform = 'translateY(20px)';
      produto.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(produto);
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new InteracoesSite();
});

document.addEventListener('componenteCarregado', (e) => {
  console.log(`🎉 Componente carregado: ${e.detail.caminho}`);
});
class ComponentLoader {
  constructor() {
    this.components = new Map();
  }

  async carregarComponente(caminho, seletor) {
    try {

      if (this.components.has(caminho)) {
        document.querySelector(seletor).innerHTML = this.components.get(caminho);
        return;
      }

      const resposta = await fetch(caminho);
      if (!resposta.ok) throw new Error(`Erro ${resposta.status}: ${caminho}`);
      
      const html = await resposta.text();

      this.components.set(caminho, html);

      const container = document.querySelector(seletor);
      if (container) {
        container.innerHTML = html;

        container.dispatchEvent(new CustomEvent('componenteCarregado', {
          detail: { caminho, seletor }
        }));
      }
      
      console.log(`✅ Componente carregado: ${caminho}`);
    } catch (erro) {
      console.error('❌ Erro ao carregar componente:', erro);
      this.mostrarErro(seletor);
    }
  }

  mostrarErro(seletor) {
    const container = document.querySelector(seletor);
    if (container) {
      container.innerHTML = `
        <div class="erro-componente" role="alert">
          <p>Erro ao carregar componente. <button onclick="location.reload()">Recarregar página</button></p>
        </div>
      `;
    }
  }

  async carregarTodosComponentes() {
    const componentes = [
      { caminho: 'componentes/header.html', seletor: '#header-container' },
      { caminho: 'componentes/nav.html', seletor: '#nav-container' },
      { caminho: 'componentes/footer.html', seletor: '#footer-container' }
    ];

    const promises = componentes.map(comp => 
      this.carregarComponente(comp.caminho, comp.seletor)
    );

    await Promise.all(promises);
    console.log('🎉 Todos os componentes foram carregados!');
  }
}

const componentLoader = new ComponentLoader();

document.addEventListener('keydown', function(e) {
  if (e.key === 'Tab') {
    document.body.classList.add('user-is-tabbing');
  }
});

document.addEventListener('mousedown', function() {
  document.body.classList.remove('user-is-tabbing');
});

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    componentLoader.carregarTodosComponentes();
  });
} else {
  componentLoader.carregarTodosComponentes();
}
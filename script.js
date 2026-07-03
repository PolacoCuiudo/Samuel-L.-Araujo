JavaScript


// ==========================================================================
// 1. GESTÃO DE DADOS (CONTEÚDO DINÂMICO)
// ==========================================================================

const dadosRecursos = [
    { titulo: "Acessibilidade Visual", desc: "Leitores de tela e contraste correto garantem navegação autônoma." },
    { titulo: "Navegação por Teclado", desc: "Estruturas totalmente operáveis sem o uso mandatório do mouse." },
    { titulo: "SEO Otimizado", desc: "Tags semânticas auxiliam tanto motores de busca quanto tecnologias assistivas." }
];

const dadosDepoimentos = [
    { texto: '"Mudar nossa plataforma para focar em WCAG dobrou nosso engajamento."', autor: "- Amanda Silva, UX Designer" },
    { texto: '"A implementação do código semântico reduziu nossa taxa de rejeição significativamente."', autor: "- Carlos Eduardo, Tech Lead" }
];

const dadosFAQ = [
    { pergunta: "O que significa WCAG?", resposta: "Web Content Accessibility Guidelines são recomendações internacionais para tornar o conteúdo web mais acessível." },
    { pergunta: "Acessibilidade estraga o design do site?", resposta: "Não. O bom design atende à estética e à função simultaneamente, garantindo boa usabilidade para todos." }
];

// Renderizadores de Conteúdo
function renderizarConteudo() {
    // 1. Grid de Recursos
    const gridEl = document.getElementById('grid-recursos');
    dadosRecursos.forEach(item => {
        gridEl.innerHTML += `
            <article class="card">
                <h3>${item.titulo}</h3>
                <p>${item.desc}</p>
            </article>
        `;
    });

    // 2. Carrossel de Depoimentos
    const carouselEl = document.getElementById('carousel-inner');
    dadosDepoimentos.forEach((item, index) => {
        carouselEl.innerHTML += `
            <div class="carousel-item" role="group" aria-roledescription="slide" aria-label="${index + 1} de ${dadosDepoimentos.length}">
                <p>${item.texto}</p>
                <strong>${item.autor}</strong>
            </div>
        `;
    });

    // 3. Accordion de FAQ
    const faqEl = document.getElementById('accordion-faq');
    dadosFAQ.forEach((item, index) => {
        const idBtn = `faq-btn-${index}`;
        const idPainel = `faq-panel-${index}`;
        faqEl.innerHTML += `
            <div class="accordion-item">
                <button id="${idBtn}" class="accordion-trigger" aria-expanded="false" aria-controls="${idPainel}">
                    ${item.pergunta}
                    <span aria-hidden="true">+</span>
                </button>
                <div id="${idPainel}" class="accordion-content" role="region" aria-labelledby="${idBtn}">
                    <p style="padding-bottom: 1rem;">${item.resposta}</p>
                </div>
            </div>
        `;
    });
}

// ==========================================================================
// 2. ACESSIBILIDADE GLOBAL (ALTO CONTRASTE E FONTE)
// ==========================================================================

function inicializarAcessibilidade() {
    // Alto Contraste
    const btnContrast = document.getElementById('btn-contrast');
    btnContrast.addEventListener('click', () => {
        const isActive = document.body.classList.toggle('high-contrast');
        btnContrast.setAttribute('aria-pressed', isActive);
        btnContrast.textContent = isActive ? "Desativar Alto Contraste" : "Ativar Alto Contraste";
    });

    // Controle do Tamanho da Fonte
    let tamanhoAtual = 100; // Porcentagem base
    const rootHtml = document.documentElement;

    document.getElementById('btn-increase-font').addEventListener('click', () => {
        if(tamanhoAtual < 140) {
            tamanhoAtual += 10;
            rootHtml.style.fontSize = `${tamanhoAtual}%`;
        }
    });

    document.getElementById('btn-decrease-font').addEventListener('click', () => {
        if(tamanhoAtual > 80) {
            tamanhoAtual -= 10;
            rootHtml.style.fontSize = `${tamanhoAtual}%`;
        }
    });
}

// ==========================================================================
// 3. COMPONENTES INTERATIVOS (LÓGICA)
// ==========================================================================

function inicializarComponentes() {
    // Lógica do Carrossel
    const inner = document.getElementById('carousel-inner');
    const items = document.querySelectorAll('.carousel-item');
    let indexAtual = 0;

    function atualizarCarrossel() {
        inner.style.transform = `translateX(-${indexAtual * 100}%)`;
    }

    document.getElementById('next-slide').addEventListener('click', () => {
        indexAtual = (indexAtual + 1) % items.length;
        atualizarCarrossel();
    });

    document.getElementById('prev-slide').addEventListener('click', () => {
        indexAtual = (indexAtual - 1 + items.length) % items.length;
        atualizarCarrossel();
    });

    // Lógica do Acordeão (Expandables)
    const triggers = document.querySelectorAll('.accordion-trigger');
    triggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const painel = document.getElementById(trigger.getAttribute('aria-controls'));
            const estaExpandido = trigger.getAttribute('aria-expanded') === 'true';

            trigger.setAttribute('aria-expanded', !estaExpandido);
            
            if (!estaExpandido) {
                painel.style.maxHeight = painel.scrollHeight + "px";
                trigger.querySelector('span').textContent = "-";
            } else {
                painel.style.maxHeight = null;
                trigger.querySelector('span').textContent = "+";
            }
        });
    });
}

// ==========================================================================
// 4. CAMADA DE ANIMAÇÃO (SCROLL REVEAL VISIBILITY)
// ==========================================================================

function inicializarScrollReveal() {
    const elementos = document.querySelectorAll('.scroll-reveal');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    elementos.forEach(el => observer.observe(el));
}

// Inicialização Geral após carregamento da árvore DOM
document.addEventListener('DOMContentLoaded', () => {
    renderizarConteudo();
    inicializarAcessibilidade();
    inicializarComponentes();
    inicializarScrollReveal();
});
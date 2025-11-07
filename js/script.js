// script.js - Funcionalidades para o site Vitralle

document.addEventListener('DOMContentLoaded', function() {
    // Menu Mobile
    inicializarMenuMobile();
    
    // Carrossel de Depoimentos - VERSÃO CORRIGIDA
    inicializarCarrosselDepoimentos();
    
    // Navegação suave
    inicializarNavegacaoSuave();
    
    // Formulários
    inicializarFormularios();
    
    // Efeitos de scroll
    inicializarEfeitosScroll();
    
    // Botões WhatsApp
    inicializarBotoesWhatsApp();
});

// Dropdown functionality para todos os dropdowns
document.addEventListener('DOMContentLoaded', function() {
    const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
    
    dropdownToggles.forEach(toggle => {
        const dropdownMenu = toggle.parentElement.querySelector('.dropdown-menu');
        
        toggle.addEventListener('click', function(e) {
            e.preventDefault();
            dropdownMenu.classList.toggle('active');
        });
        
        // Fechar dropdown ao clicar fora
        document.addEventListener('click', function(e) {
            if (!toggle.contains(e.target) && !dropdownMenu.contains(e.target)) {
                dropdownMenu.classList.remove('active');
            }
        });
    });
});

// Menu Mobile
function inicializarMenuMobile() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('nav ul');
    
    if (menuBtn && navMenu) {
        menuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            const icon = this.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            }
        });
        
        // Fechar menu ao clicar em um link
        const navLinks = document.querySelectorAll('nav ul li a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                if (menuBtn.querySelector('i')) {
                    menuBtn.querySelector('i').classList.remove('fa-times');
                    menuBtn.querySelector('i').classList.add('fa-bars');
                }
            });
        });
    }
}

// Carrossel de Depoimentos - VERSÃO CORRIGIDA E SIMPLIFICADA
function inicializarCarrosselDepoimentos() {
    const btnAnterior = document.querySelector('.carrossel-btn.anterior');
    const btnProximo = document.querySelector('.carrossel-btn.proximo');
    const container = document.querySelector('.depoimentos-container');
    const slides = document.querySelectorAll('.depoimento-item');
    
    if (!container || slides.length === 0) return;
    
    let indiceAtual = 0;
    const totalSlides = slides.length;
    
    function atualizarCarrossel() {
        // Para 3 slides visíveis, movemos o container
        const translateX = -indiceAtual * 100;
        container.style.transform = `translateX(${translateX}%)`;
        container.style.transition = 'transform 0.5s ease';
    }
    
    // Botão Anterior
    if (btnAnterior) {
        btnAnterior.addEventListener('click', function() {
            if (indiceAtual > 0) {
                indiceAtual--;
                atualizarCarrossel();
            }
        });
    }
    
    // Botão Próximo
    if (btnProximo) {
        btnProximo.addEventListener('click', function() {
            if (indiceAtual < totalSlides - 1) {
                indiceAtual++;
                atualizarCarrossel();
            }
        });
    }
    
    // Inicializar
    atualizarCarrossel();
}

// Navegação suave
function inicializarNavegacaoSuave() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Se for link interno (#)
            if (href !== '#' && href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                
                if (target) {
                    const headerHeight = document.querySelector('header')?.offsetHeight || 0;
                    const targetPosition = target.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// Formulários
function inicializarFormularios() {
    const formularioContato = document.getElementById('form-contato');
    
    if (formularioContato) {
        formularioContato.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validação básica
            const nome = document.getElementById('nome').value.trim();
            const email = document.getElementById('email').value.trim();
            const mensagem = document.getElementById('mensagem').value.trim();
            
            if (!nome || !email || !mensagem) {
                mostrarNotificacao('Por favor, preencha todos os campos obrigatórios.', 'erro');
                return;
            }
            
            if (!validarEmail(email)) {
                mostrarNotificacao('Por favor, insira um e-mail válido.', 'erro');
                return;
            }
            
            // Simulação de envio
            mostrarNotificacao(`Obrigado, ${nome}! Sua mensagem foi enviada com sucesso. Entraremos em contato em breve.`, 'sucesso');
            
            // Limpar formulário
            formularioContato.reset();
        });
    }
}

// Validação de e-mail
function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Sistema de notificação
function mostrarNotificacao(mensagem, tipo = 'info') {
    // Criar elemento de notificação
    const notificacao = document.createElement('div');
    notificacao.className = `notificacao notificacao-${tipo}`;
    notificacao.innerHTML = `
        <span>${mensagem}</span>
        <button class="fechar-notificacao">&times;</button>
    `;
    
    // Estilos da notificação
    notificacao.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 5px;
        color: white;
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 15px;
        max-width: 400px;
        animation: slideIn 0.3s ease;
    `;
    
    // Cores baseadas no tipo
    const cores = {
        sucesso: '#10B981',
        erro: '#EF4444',
        info: '#3B82F6'
    };
    
    notificacao.style.background = cores[tipo] || cores.info;
    
    // Botão fechar
    const btnFechar = notificacao.querySelector('.fechar-notificacao');
    btnFechar.style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 20px;
        cursor: pointer;
        padding: 0;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    btnFechar.addEventListener('click', function() {
        notificacao.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (notificacao.parentNode) {
                notificacao.parentNode.removeChild(notificacao);
            }
        }, 300);
    });
    
    // Adicionar ao body
    document.body.appendChild(notificacao);
    
    // Auto-remover após 5 segundos
    setTimeout(() => {
        if (notificacao.parentNode) {
            notificacao.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (notificacao.parentNode) {
                    notificacao.parentNode.removeChild(notificacao);
                }
            }, 300);
        }
    }, 5000);
}

// Efeitos de scroll
function inicializarEfeitosScroll() {
    // Header fixo com efeito
    const header = document.querySelector('header');
    
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                header.style.background = 'rgba(255, 255, 255, 0.95)';
                header.style.backdropFilter = 'blur(10px)';
                header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            } else {
                header.style.background = 'var(--branco)';
                header.style.backdropFilter = 'none';
                header.style.boxShadow = 'none';
            }
        });
    }
    
    // Animação de entrada nas seções
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observar seções para animação
    const secoes = document.querySelectorAll('section');
    secoes.forEach(secao => {
        secao.style.opacity = '0';
        secao.style.transform = 'translateY(30px)';
        secao.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(secao);
    });
}

// Botões WhatsApp
function inicializarBotoesWhatsApp() {
    const botoesWhatsApp = document.querySelectorAll('.whatsapp-btn');
    
    botoesWhatsApp.forEach(botao => {
        botao.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Número padrão (substitua pelo número correto)
            const numeroWhatsApp = '556032268322';
            const mensagem = 'Olá! Gostaria de mais informações sobre os produtos Vitralle.';
            
            const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`;
            
            // Abrir em nova aba
            window.open(urlWhatsApp, '_blank');
        });
    });
}

// Utilitários adicionais
function formatarTelefone(telefone) {
    // Remove tudo que não é número
    const numeros = telefone.replace(/\D/g, '');
    
    // Formatação básica para telefones brasileiros
    if (numeros.length === 11) {
        return numeros.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    } else if (numeros.length === 10) {
        return numeros.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
    }
    
    return telefone;
}

// Inicializar formatação de telefones
document.addEventListener('DOMContentLoaded', function() {
    const elementosTelefone = document.querySelectorAll('a[href^="tel:"]');
    
    elementosTelefone.forEach(elemento => {
        const numero = elemento.getAttribute('href').replace('tel:', '');
        const numeroFormatado = formatarTelefone(numero);
        elemento.textContent = numeroFormatado;
    });
});

// CSS para animações (adicionado dinamicamente)
const estilosAnimacao = `
@keyframes slideIn {
    from {
        transform: translateX(100%);
        opacity: 0;
    }
    to {
        transform: translateX(0);
        opacity: 1;
    }
}

@keyframes slideOut {
    from {
        transform: translateX(0);
        opacity: 1;
    }
    to {
        transform: translateX(100%);
        opacity: 0;
    }
}

.depoimentos-container {
    transition: transform 0.5s ease;
}

@media (max-width: 768px) {
    .notificacao {
        right: 10px !important;
        left: 10px !important;
        max-width: none !important;
    }
}
`;

// Adicionar estilos de animação ao documento
const styleSheet = document.createElement('style');
styleSheet.textContent = estilosAnimacao;
document.head.appendChild(styleSheet);

// Exportar funções para uso global (se necessário)
window.Vitralle = {
    mostrarNotificacao,
    formatarTelefone,
    validarEmail
};
// ===== MENU MOBILE =====
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = menuToggle.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Fecha o menu ao clicar em um link
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });
}

// ===== HEADER SCROLL EFFECT =====
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)';
        header.style.background = 'rgba(26, 26, 46, 0.99)';
    } else {
        header.style.boxShadow = '0 2px 15px rgba(0, 0, 0, 0.15)';
        header.style.background = 'rgba(26, 26, 46, 0.97)';
    }
});

// ===== NAVEGAÇÃO ATIVA (SCROLL SPY) =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('#nav-menu a');

function updateActiveLink() {
    const scrollY = window.scrollY + 120;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + sectionId) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveLink);

// ===== BOTÃO VOLTAR AO TOPO =====
const backToTop = document.getElementById('back-to-top');
if (backToTop) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
}

// ===== ANO ATUAL NO FOOTER =====
const anoAtual = document.getElementById('ano-atual');
if (anoAtual) {
    anoAtual.textContent = new Date().getFullYear();
}

// ===== FORMULÁRIO DE CONTATO =====
const formContato = document.getElementById('form-contato');
const formFeedback = document.getElementById('form-feedback');

if (formContato) {
    formContato.addEventListener('submit', (e) => {
        e.preventDefault();

        const nome = document.getElementById('nome').value.trim();
        const email = document.getElementById('email').value.trim();
        const telefone = document.getElementById('telefone').value.trim();
        const assunto = document.getElementById('assunto').value.trim();
        const mensagem = document.getElementById('mensagem').value.trim();

        // Validação básica
        if (!nome || !email || !assunto || !mensagem) {
            formFeedback.className = 'form-feedback error';
            formFeedback.textContent = 'Por favor, preencha todos os campos obrigatórios.';
            return;
        }

        // Validação de e-mail
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            formFeedback.className = 'form-feedback error';
            formFeedback.textContent = 'Por favor, informe um e-mail válido.';
            return;
        }

        // Simulação de envio (aqui você pode integrar com um backend ou serviço de e-mail)
        formFeedback.className = 'form-feedback success';
        formFeedback.textContent = 'Mensagem enviada com sucesso! Entraremos em contato em breve.';

        // Log dos dados (para demonstração)
        console.log('Dados do formulário:', { nome, email, telefone, assunto, mensagem });

        // Limpa o formulário
        formContato.reset();

        // Remove a mensagem de sucesso após 6 segundos
        setTimeout(() => {
            formFeedback.className = 'form-feedback';
            formFeedback.textContent = '';
        }, 6000);
    });
}

// ===== ANIMAÇÃO DE APARECIMENTO (FADE-IN) =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.sobre-card, .servico-card, .empresa-card, .politica-block, .contato-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

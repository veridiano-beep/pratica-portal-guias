// Aguarda o carregamento completo do DOM
document.addEventListener('DOMContentLoaded', function () {

    /* ==========================================
       1. MENU MOBILE (ABRIR / FECHAR)
    ========================================== */
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNav');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const menuIcon = mobileMenuBtn.querySelector('i');

    mobileMenuBtn.addEventListener('click', function () {
        mobileNav.classList.toggle('active');
        // Alterna o ícone entre hambúrguer e X
        if (mobileNav.classList.contains('active')) {
            menuIcon.classList.remove('fa-bars');
            menuIcon.classList.add('fa-xmark');
        } else {
            menuIcon.classList.remove('fa-xmark');
            menuIcon.classList.add('fa-bars');
        }
    });

    // Fecha o menu ao clicar em um link
    mobileLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            mobileNav.classList.remove('active');
            menuIcon.classList.remove('fa-xmark');
            menuIcon.classList.add('fa-bars');
        });
    });

    /* ==========================================
       2. HEADER COM EFEITO DE SCROLL
    ========================================== */
    const header = document.getElementById('header');

    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
            header.style.padding = '0';
        } else {
            header.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)';
        }
    });

    /* ==========================================
       3. SCROLL SUAVE COM COMPENSAÇÃO DO HEADER FIXO
    ========================================== */
    const allNavLinks = document.querySelectorAll('a[href^="#"]');

    allNavLinks.forEach(function (link) {
        link.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                e.preventDefault();
                const headerHeight = header.offsetHeight;
                const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    /* ==========================================
       4. ANIMAÇÃO DE REVELAÇÃO AO SCROLL (FADE IN)
    ========================================== */
    const revealElements = document.querySelectorAll(
        '.sobre-card, .produto-card, .info-card, .contato-card'
    );

    // Estado inicial: invisível e deslocado
    revealElements.forEach(function (el) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(function (el) {
        revealObserver.observe(el);
    });

    /* ==========================================
       5. ANO ATUAL AUTOMÁTICO NO FOOTER
    ========================================== */
    const footerBottom = document.querySelector('.footer-bottom p');
    if (footerBottom) {
        const currentYear = new Date().getFullYear();
        footerBottom.innerHTML = '&copy; ' + currentYear +
            ' Prática de Teresópolis Materiais de Construção e Artigos LTDA. Todos os direitos reservados.';
    }

    /* ==========================================
       6. FECHAR MENU MOBILE AO REDIMENSIONAR A TELA
    ========================================== */
    window.addEventListener('resize', function () {
        if (window.innerWidth > 968) {
            mobileNav.classList.remove('active');
            menuIcon.classList.remove('fa-xmark');
            menuIcon.classList.add('fa-bars');
        }
    });

    /* ==========================================
       7. DESTAQUE DO LINK ATIVO NO MENU (SCROLLSPY)
    ========================================== */
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.desktop-nav a');

    window.addEventListener('scroll', function () {
        let current = '';
        const scrollPos = window.pageYOffset + header.offsetHeight + 100;

        sections.forEach(function (section) {
            if (scrollPos >= section.offsetTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(function (link) {
            link.style.color = '';
            if (link.getAttribute('href') === '#' + current) {
                link.style.color = 'var(--primary)';
            }
        });
    });

    /* ==========================================
       8. BOTÃO VOLTAR AO TOPO (CRIADO VIA JS)
    ========================================== */
    const backToTop = document.createElement('button');
    backToTop.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
    backToTop.setAttribute('aria-label', 'Voltar ao topo');
    backToTop.style.cssText = `
        position: fixed;
        bottom: 95px;
        right: 25px;
        width: 48px;
        height: 48px;
        border-radius: 50%;
        background: var(--primary);
        color: #fff;
        border: none;
        font-size: 1.1rem;
        cursor: pointer;
        box-shadow: 0 4px 15px rgba(249, 115, 22, 0.4);
        z-index: 998;
        opacity: 0;
        visibility: hidden;
        transform: translateY(20px);
        transition: all 0.3s ease;
    `;
    document.body.appendChild(backToTop);

    window.addEventListener('scroll', function () {
        if (window.scrollY > 400) {
            backToTop.style.opacity = '1';
            backToTop.style.visibility = 'visible';
            backToTop.style.transform = 'translateY(0)';
        } else {
            backToTop.style.opacity = '0';
            backToTop.style.visibility = 'hidden';
            backToTop.style.transform = 'translateY(20px)';
        }
    });

    backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    backToTop.addEventListener('mouseenter', function () {
        backToTop.style.background = 'var(--primary-dark)';
        backToTop.style.transform = 'translateY(-3px)';
    });

    backToTop.addEventListener('mouseleave', function () {
        backToTop.style.background = 'var(--primary)';
        backToTop.style.transform = 'translateY(0)';
    });

    /* ==========================================
       9. CONTADOR ANIMADO (ANOS DE TRADIÇÃO)
    ========================================== */
    function animateCounter(element, target, duration) {
        let start = 0;
        const increment = target / (duration / 16);

        function update() {
            start += increment;
            if (start < target) {
                element.textContent = Math.ceil(start);
                requestAnimationFrame(update);
            } else {
                element.textContent = target;
            }
        }
        update();
    }

    const infoHighlight = document.querySelector('.info-highlight p');
    if (infoHighlight) {
        const counterObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    // Mantém o texto original, apenas destaca visualmente
                    infoHighlight.style.fontWeight = '600';
                    infoHighlight.style.color = 'var(--primary-dark)';
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        counterObserver.observe(infoHighlight);
    }

    /* ==========================================
       10. LOG DE BOAS-VINDAS NO CONSOLE
    ========================================== */
    console.log(
        '%c Prática de Teresópolis ',
        'background: #f97316; color: #fff; font-size: 16px; font-weight: bold; padding: 8px 16px; border-radius: 8px;'
    );
    console.log(
        '%c Materiais de Construção e Artigos LTDA - Desde 1998 ',
        'color: #0ea5e9; font-size: 12px; font-weight: bold;'
    );
    console.log('CNPJ: 02.530.399/0001-48 | Teresópolis - RJ');

});

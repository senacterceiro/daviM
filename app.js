// Aguarda o carregamento completo da página
document.addEventListener('DOMContentLoaded', function() {
    // Variáveis globais
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');
    const header = document.querySelector('.header');
    
    // Carrossel
    const carouselTrack = document.querySelector('.carousel-track');
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    let currentSlide = 0;
    let autoSlideInterval;
    
    // Menu Mobile
    function initMobileMenu() {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
        
        // Fecha menu ao clicar em um link
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });
        
        // Fecha menu ao clicar fora
        document.addEventListener('click', function(e) {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });
    }
    
    // Navegação suave
    function initSmoothScrolling() {
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const headerHeight = header.offsetHeight;
                    const targetPosition = targetSection.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
        
        // Scroll suave para o botão hero
        const heroBtn = document.querySelector('.hero-btn');
        if (heroBtn) {
            heroBtn.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const headerHeight = header.offsetHeight;
                    const targetPosition = targetSection.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        }
    }
    
    // Header scroll effect
    function initHeaderEffect() {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                header.style.background = 'rgba(250, 250, 250, 0.98)';
                header.style.boxShadow = '0 2px 20px rgba(139, 69, 19, 0.15)';
            } else {
                header.style.background = 'rgba(250, 250, 250, 0.95)';
                header.style.boxShadow = '0 2px 20px rgba(139, 69, 19, 0.1)';
            }
        });
    }
    
    // Carrossel de imagens
    function initCarousel() {
        if (!carouselTrack || slides.length === 0) return;
        
        function updateCarousel() {
            const slideWidth = slides[0].offsetWidth;
            carouselTrack.style.transform = `translateX(-${currentSlide * slideWidth}px)`;
            
            // Atualiza indicadores
            indicators.forEach((indicator, index) => {
                indicator.classList.toggle('active', index === currentSlide);
            });
            
            // Atualiza slides
            slides.forEach((slide, index) => {
                slide.classList.toggle('active', index === currentSlide);
            });
        }
        
        function nextSlide() {
            currentSlide = (currentSlide + 1) % slides.length;
            updateCarousel();
        }
        
        function prevSlide() {
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            updateCarousel();
        }
        
        function goToSlide(slideIndex) {
            currentSlide = slideIndex;
            updateCarousel();
        }
        
        // Event listeners dos botões
        if (nextBtn) {
            nextBtn.addEventListener('click', function() {
                nextSlide();
                resetAutoSlide();
            });
        }
        
        if (prevBtn) {
            prevBtn.addEventListener('click', function() {
                prevSlide();
                resetAutoSlide();
            });
        }
        
        // Event listeners dos indicadores
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', function() {
                goToSlide(index);
                resetAutoSlide();
            });
        });
        
        // Auto-slide
        function startAutoSlide() {
            autoSlideInterval = setInterval(nextSlide, 5000);
        }
        
        function stopAutoSlide() {
            if (autoSlideInterval) {
                clearInterval(autoSlideInterval);
            }
        }
        
        function resetAutoSlide() {
            stopAutoSlide();
            startAutoSlide();
        }
        
        // Pausa auto-slide quando mouse está sobre o carrossel
        const carousel = document.querySelector('.carousel');
        if (carousel) {
            carousel.addEventListener('mouseenter', stopAutoSlide);
            carousel.addEventListener('mouseleave', startAutoSlide);
        }
        
        // Responsividade do carrossel
        function handleCarouselResize() {
            updateCarousel();
        }
        
        window.addEventListener('resize', handleCarouselResize);
        
        // Inicializa carrossel
        updateCarousel();
        startAutoSlide();
        
        // Teclado navigation
        document.addEventListener('keydown', function(e) {
            if (e.key === 'ArrowLeft') {
                prevSlide();
                resetAutoSlide();
            } else if (e.key === 'ArrowRight') {
                nextSlide();
                resetAutoSlide();
            }
        });
    }
    
    // Animações de entrada
    function initScrollAnimations() {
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
        
        // Elementos para animar
        const elementsToAnimate = [
            '.biografia-card',
            '.poema-destaque',
            '.poema-card',
            '.analise-card',
            '.carousel-container',
            '.referencias-card'
        ];
        
        elementsToAnimate.forEach(selector => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(el => {
                el.style.opacity = '0';
                el.style.transform = 'translateY(30px)';
                el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                observer.observe(el);
            });
        });
    }
    
    // Navegação ativa baseada na seção
    function initActiveNavigation() {
        const sections = document.querySelectorAll('section[id]');
        
        function updateActiveNav() {
            const scrollPosition = window.scrollY + header.offsetHeight + 50;
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');
                const navLink = document.querySelector(`a[href="#${sectionId}"]`);
                
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    navLinks.forEach(link => link.classList.remove('active'));
                    if (navLink) {
                        navLink.classList.add('active');
                    }
                }
            });
        }
        
        window.addEventListener('scroll', updateActiveNav);
        updateActiveNav(); // Executa uma vez ao carregar
    }
    
    // Botão "Voltar ao topo"
    function initBackToTop() {
        // Cria o botão
        const backToTopBtn = document.createElement('button');
        backToTopBtn.innerHTML = '↑';
        backToTopBtn.className = 'back-to-top';
        backToTopBtn.setAttribute('aria-label', 'Voltar ao topo');
        
        // Estilos do botão
        const btnStyles = {
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            border: 'none',
            background: '#8b4513',
            color: 'white',
            fontSize: '20px',
            cursor: 'pointer',
            opacity: '0',
            visibility: 'hidden',
            transition: 'all 0.3s ease',
            zIndex: '999',
            boxShadow: '0 4px 20px rgba(139, 69, 19, 0.3)'
        };
        
        Object.assign(backToTopBtn.style, btnStyles);
        document.body.appendChild(backToTopBtn);
        
        // Mostra/esconde o botão baseado no scroll
        window.addEventListener('scroll', function() {
            if (window.scrollY > 500) {
                backToTopBtn.style.opacity = '1';
                backToTopBtn.style.visibility = 'visible';
            } else {
                backToTopBtn.style.opacity = '0';
                backToTopBtn.style.visibility = 'hidden';
            }
        });
        
        // Hover effect
        backToTopBtn.addEventListener('mouseenter', function() {
            this.style.background = '#654321';
            this.style.transform = 'scale(1.1)';
        });
        
        backToTopBtn.addEventListener('mouseleave', function() {
            this.style.background = '#8b4513';
            this.style.transform = 'scale(1)';
        });
        
        // Clique do botão
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // Loading animation
    function initLoadingAnimation() {
        const body = document.body;
        body.style.opacity = '0';
        
        window.addEventListener('load', function() {
            setTimeout(() => {
                body.style.transition = 'opacity 0.5s ease';
                body.style.opacity = '1';
            }, 100);
        });
    }
    
    // Inicialização de todas as funções
    function init() {
        initLoadingAnimation();
        initMobileMenu();
        initSmoothScrolling();
        initHeaderEffect();
        initCarousel();
        initScrollAnimations();
        initActiveNavigation();
        initBackToTop();
        
        console.log('Site Paulo Leminski carregado com sucesso!');
    }
    
    // Inicia todas as funcionalidades
    init();
    
    // Adiciona estilos CSS para a navegação ativa
    const style = document.createElement('style');
    style.textContent = `
        .nav-menu a.active {
            color: #d2b48c;
        }
        .nav-menu a.active::after {
            width: 100%;
        }
    `;
    document.head.appendChild(style);
});
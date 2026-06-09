document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. SCROLL DO HEADER
    // ==========================================
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ==========================================
    // 2. MENU MOBILE
    // ==========================================
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    };

    menuToggle.addEventListener('click', toggleMenu);

    // Fecha o menu ao clicar em qualquer link de navegação
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });


    // ==========================================
    // 3. TOGGLE DE PREÇOS DINÂMICO
    // ==========================================
    const pricingToggle = document.getElementById('pricing-toggle');
    const labelMonthly = document.getElementById('label-monthly');
    const labelAnnual = document.getElementById('label-annual');
    
    const priceLight = document.getElementById('price-light');
    const priceVip = document.getElementById('price-vip');
    const priceUltimate = document.getElementById('price-ultimate');

    // Valores para cada período
    const prices = {
        monthly: { light: '119', vip: '179', ultimate: '299' },
        annual: { light: '95', vip: '143', ultimate: '239' }
    };

    let isAnnual = false;

    const updatePrices = (annualState) => {
        isAnnual = annualState;
        
        // Ativa/Desativa botões e labels
        if (isAnnual) {
            pricingToggle.classList.add('active');
            labelAnnual.classList.add('active');
            labelMonthly.classList.remove('active');
        } else {
            pricingToggle.classList.remove('active');
            labelAnnual.classList.remove('active');
            labelMonthly.classList.add('active');
        }

        // Animação de transição nos valores numéricos (Fade Out -> Altera valor -> Fade In)
        const allPrices = [priceLight, priceVip, priceUltimate];
        allPrices.forEach(priceEl => {
            priceEl.style.opacity = '0';
            priceEl.style.transform = 'translateY(-10px)';
        });

        setTimeout(() => {
            const currentPeriod = isAnnual ? 'annual' : 'monthly';
            priceLight.textContent = prices[currentPeriod].light;
            priceVip.textContent = prices[currentPeriod].vip;
            priceUltimate.textContent = prices[currentPeriod].ultimate;

            allPrices.forEach(priceEl => {
                priceEl.style.opacity = '1';
                priceEl.style.transform = 'translateY(0)';
            });
        }, 250);
    };

    // Cliques no Toggle
    pricingToggle.addEventListener('click', () => updatePrices(!isAnnual));
    labelMonthly.addEventListener('click', () => updatePrices(false));
    labelAnnual.addEventListener('click', () => updatePrices(true));


    // Preencher automaticamente o campo do plano ao clicar em "Selecionar Plano"
    const selectPlanBtns = document.querySelectorAll('.btn-select-plan');
    const selectedPlanField = document.getElementById('selected-plan-field');

    selectPlanBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const planName = btn.getAttribute('data-plan');
            if (selectedPlanField) {
                selectedPlanField.value = planName;
            }
        });
    });


    // ==========================================
    // 4. CARROSSEL DE DEPOIMENTOS
    // ==========================================
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    
    let currentSlide = 0;
    let autoSlideInterval;

    const showSlide = (index) => {
        // Remove active class de slides e dots
        slides.forEach(slide => {
            slide.classList.remove('active');
            slide.classList.remove('exit-left');
        });
        dots.forEach(dot => dot.classList.remove('active'));

        // Configura slide ativo
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    };

    const nextSlide = () => {
        let index = currentSlide + 1;
        if (index >= slides.length) {
            index = 0;
        }
        showSlide(index);
    };

    const prevSlide = () => {
        let index = currentSlide - 1;
        if (index < 0) {
            index = slides.length - 1;
        }
        showSlide(index);
    };

    // Event Listeners dos botões
    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetAutoSlide();
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetAutoSlide();
    });

    // Cliques nos indicadores (Dots)
    dots.forEach(dot => {
        dot.addEventListener('click', (e) => {
            const index = parseInt(dot.getAttribute('data-index'));
            showSlide(index);
            resetAutoSlide();
        });
    });

    // Auto-slide automático a cada 5 segundos
    const startAutoSlide = () => {
        autoSlideInterval = setInterval(nextSlide, 5000);
    };

    const resetAutoSlide = () => {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    };

    startAutoSlide();

    // Pausar carrossel ao passar o mouse por cima
    const carouselWrapper = document.querySelector('.testimonials-carousel-wrapper');
    carouselWrapper.addEventListener('mouseenter', () => clearInterval(autoSlideInterval));
    carouselWrapper.addEventListener('mouseleave', startAutoSlide);


    // ==========================================
    // 5. VALIDAÇÃO DE FORMULÁRIO E ENVIO MOCK
    // ==========================================
    const leadForm = document.getElementById('lead-form');
    const successCard = document.getElementById('success-card');
    const btnSubmit = document.getElementById('btn-submit-form');
    const btnReset = document.getElementById('btn-reset-form');

    // Função de validação de campos
    const validateField = (input, errorId) => {
        const errorEl = document.getElementById(errorId);
        const group = input.parentElement;
        
        let isValid = true;
        
        if (input.required && !input.value.trim()) {
            isValid = false;
        } else if (input.type === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            isValid = emailRegex.test(input.value);
        } else if (input.type === 'tel') {
            // Regra simples: pelo menos 9 caracteres numéricos
            const numDigits = input.value.replace(/\D/g, '').length;
            isValid = numDigits >= 8;
        }

        if (!isValid) {
            group.classList.add('invalid');
            return false;
        } else {
            group.classList.remove('invalid');
            return true;
        }
    };

    // Validações em tempo real ao digitar (blur)
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const goalSelect = document.getElementById('goal');

    nameInput.addEventListener('blur', () => validateField(nameInput, 'error-name'));
    emailInput.addEventListener('blur', () => validateField(emailInput, 'error-email'));
    phoneInput.addEventListener('blur', () => validateField(phoneInput, 'error-phone'));
    goalSelect.addEventListener('change', () => validateField(goalSelect, 'error-goal'));

    // Submissão do Formulário
    leadForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Valida todos os campos antes de enviar
        const isNameValid = validateField(nameInput, 'error-name');
        const isEmailValid = validateField(emailInput, 'error-email');
        const isPhoneValid = validateField(phoneInput, 'error-phone');
        const isGoalValid = validateField(goalSelect, 'error-goal');

        if (isNameValid && isEmailValid && isPhoneValid && isGoalValid) {
            // Efeito Loading
            btnSubmit.disabled = true;
            btnSubmit.classList.add('loading');

            // Simula uma chamada de rede (1.8s de delay)
            setTimeout(() => {
                btnSubmit.disabled = false;
                btnSubmit.classList.remove('loading');
                
                // Exibe card de sucesso
                successCard.classList.add('active');
            }, 1800);
        }
    });

    // Reiniciar formulário
    btnReset.addEventListener('click', () => {
        leadForm.reset();
        successCard.classList.remove('active');
        
        // Remove classes invalid
        document.querySelectorAll('.form-group').forEach(group => {
            group.classList.remove('invalid');
        });
    });


    // ==========================================
    // 6. SCROLL REVEAL (INTERSECTION OBSERVER)
    // ==========================================
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Para de observar depois que o elemento já foi revelado
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15, // Revela quando 15% do elemento estiver visível
        rootMargin: '0px 0px -50px 0px' // Offset sutil para baixo
    });

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

});

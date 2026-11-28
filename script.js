// Nurses Glow Up - Script de Funcionalidad Interactiva

document.addEventListener('DOMContentLoaded', () => {
    // 1. Menú Hamburguesa Móvil
    const hamburger = document.getElementById('hamburger-btn');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Cerrar menú al hacer clic en un enlace
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // 2. Acordeón de Preguntas Frecuentes (FAQ)
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const questionBtn = item.querySelector('.faq-question');
        if (questionBtn) {
            questionBtn.addEventListener('click', () => {
                const isOpen = item.classList.contains('active');
                
                // Cerrar todos los demás ítems
                faqItems.forEach(i => i.classList.remove('active'));

                // Si no estaba abierto, abrir el clickeado
                if (!isOpen) {
                    item.classList.add('active');
                }
            });
        }
    });

    // 3. Modales de Detalles de Tratamientos
    const modal = document.getElementById('treatment-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalImage = document.getElementById('modal-image');
    const modalDesc = document.getElementById('modal-description');
    const modalBenefits = document.getElementById('modal-benefits');
    const modalDuration = document.getElementById('modal-duration');
    const closeModalBtn = document.querySelector('.close-modal');

    // Datos detallados de los tratamientos
    const treatmentDetails = {
        'prp-facial': {
            title: 'Plasma Rico en Plaquetas (PRP) Facial',
            image: 'https://images.unsplash.com/photo-1761819920857-7edc5e808fd3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGZhY2lhbCUyMHBsYXNmYXxlbnwwfHwwfHx8MA%3D%3D',
            description: 'El PRP Facial es un tratamiento autólogo bioseguro que utiliza los factores de crecimiento concentrados en tu propia sangre para bioestimular las células de la piel. Promueve la síntesis natural de colágeno y elastina, restaurando la firmeza, hidratación y luminosidad de tu rostro.',
            benefits: [
                'Atenúa líneas de expresión y microarrugas.',
                'Disminuye la apariencia de poros dilatados y cicatrices.',
                'Aporta brillo natural, tersura e hidratación profunda.',
                'Tratamiento 100% biocompatible, sin riesgo de alergia o rechazo.'
            ],
            duration: '60 minutos aprox.'
        },
        'prp-capilar': {
            title: 'Plasma Rico en Plaquetas (PRP) Capilar',
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7YE_KR2tN-yp8CZ4NNu9V2UW1KtImDKMwFx2wln4JhcDQnHLaY2aOvynt&s=10',
            description: 'Terapia avanzada para revitalizar el cuero cabelludo. Al aplicar los factores de crecimiento en las zonas donde el cabello ha perdido densidad, se regeneran los folículos pilosos debilitados, estimulando la fase de crecimiento activo y frenando la caída.',
            benefits: [
                'Frena eficazmente la caída excesiva del cabello.',
                'Aumenta el grosor, fuerza y densidad de la hebra capilar.',
                'Mejora la vascularización y salud del cuero cabelludo.',
                'Resultados progresivos con aspecto totalmente natural.'
            ],
            duration: '60 minutos aprox.'
        },
        'limpieza-facial': {
            title: 'Limpieza Facial Profunda',
            image: 'alta_frecuencia.jpg',
            description: 'Higiene cutánea clínica integral que elimina impurezas, exceso de sebo y células muertas mediante extracción profesional y terapia descongestiva con alta frecuencia. Devuelve luminosidad, suavidad y prepara la piel para tratamientos avanzados.',
            benefits: [
                'Descongestión profunda de piel apagada y poros obstruidos.',
                'Control de brotes y manejo clínico de acné leve.',
                'Incluye alta frecuencia bactericida, oxigenante y calmante.',
                'Base óptima previa para peelings químicos e incluye asesoría de skincare personalizada post-sesión.'
            ],
            duration: '60 minutos aprox.'
        }
    };

    // Abrir modal al hacer clic en "Más Información" o en la tarjeta
    const detailButtons = document.querySelectorAll('.open-treatment-details');
    detailButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const treatmentKey = btn.getAttribute('data-treatment');
            const data = treatmentDetails[treatmentKey];

            if (data && modal) {
                modalTitle.textContent = data.title;
                modalImage.src = data.image;
                modalImage.alt = data.title;
                modalDesc.textContent = data.description;
                modalDuration.textContent = data.duration;

                // Limpiar y llenar lista de beneficios
                modalBenefits.innerHTML = '';
                data.benefits.forEach(b => {
                    const li = document.createElement('li');
                    li.innerHTML = `<i class="fas fa-check-circle"></i> ${b}`;
                    modalBenefits.appendChild(li);
                });

                modal.classList.add('show');
                document.body.style.overflow = 'hidden'; // Evitar scroll de fondo
            }
        });
    });

    // Cerrar modal
    if (closeModalBtn && modal) {
        closeModalBtn.addEventListener('click', () => {
            modal.classList.remove('show');
            document.body.style.overflow = '';
        });

        // Cerrar al hacer clic fuera del contenido
        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('show');
                document.body.style.overflow = '';
            }
        });
    }

    // 4. Animaciones al scroll (Intersection Observer)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.card, .about-content, .stat-card, .faq-item, .testimonial-card, .facial-level-card');
    animatedElements.forEach(el => {
        observer.observe(el);
    });

    // 5. Pestañas Interactivas de Cuidado Facial Clínico
    const facialTabs = document.querySelectorAll('.facial-tab');
    const facialPanels = document.querySelectorAll('.facial-panel');
    const levelJumpButtons = document.querySelectorAll('[data-jump-tab]');

    function activateFacialTab(tabKey) {
        facialTabs.forEach(tab => {
            const isMatch = tab.getAttribute('data-tab') === tabKey;
            tab.classList.toggle('active', isMatch);
            tab.setAttribute('aria-selected', isMatch ? 'true' : 'false');
        });
        facialPanels.forEach(panel => {
            const isMatch = panel.getAttribute('data-panel') === tabKey;
            panel.classList.toggle('active', isMatch);
        });
    }

    facialTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            activateFacialTab(tab.getAttribute('data-tab'));
        });
    });

    levelJumpButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-jump-tab');
            activateFacialTab(targetTab);
            const protocolsEl = document.getElementById('protocolos-faciales');
            if (protocolsEl) {
                protocolsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // 6. Lightbox de Presentación (10 Láminas de Cuidado Facial)
    const facialSlides = [
        { src: 'cuidado-facial/01-portada.png', title: 'Cuidado Facial Clínico y Personalizado — Claudia Flores' },
        { src: 'cuidado-facial/02-niveles-renovacion.jpg', title: 'Enfoque Clínico: Tres Niveles de Renovación Cutánea' },
        { src: 'cuidado-facial/03-asesoria-skincare.jpg', title: 'Diagnóstico y Rutina: Asesoría de Skincare Personalizada' },
        { src: 'cuidado-facial/04-limpieza-facial.jpg', title: 'Higiene Cutánea Clínica: Limpieza Facial Profunda' },
        { src: 'cuidado-facial/05-peeling-piel-acneica.jpg', title: 'Peeling Seborregulador: Peeling para Piel Acneica' },
        { src: 'cuidado-facial/06-peeling-piel-sensible.jpg', title: 'Renovación Delicada: Peeling para Piel Sensible' },
        { src: 'cuidado-facial/07-peeling-pieles-maduras.jpg', title: 'Reafirmación y Revitalización: Peeling para Pieles Maduras' },
        { src: 'cuidado-facial/08-peeling-manchas.jpg', title: 'Protocolo Despigmentante: Peeling para Manchas' },
        { src: 'cuidado-facial/09-portafolio-servicios.jpg', title: 'Guía de Tratamientos: Portafolio de Servicios Faciales' },
        { src: 'cuidado-facial/10-agenda-evaluacion.png', title: 'Agenda tu Evaluación — Claudia Flores (+56 9 6865 3021)' }
    ];

    const lightbox = document.getElementById('slide-lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxCounter = document.getElementById('lightbox-counter');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    const slideTriggers = document.querySelectorAll('.open-slide-lightbox');

    let currentSlideIndex = 0;

    function renderLightboxSlide(index) {
        currentSlideIndex = (index + facialSlides.length) % facialSlides.length;
        const slide = facialSlides[currentSlideIndex];
        if (lightboxImg && lightboxTitle && lightboxCounter) {
            lightboxImg.src = slide.src;
            lightboxImg.alt = slide.title;
            lightboxTitle.textContent = slide.title;
            lightboxCounter.textContent = `${currentSlideIndex + 1} / ${facialSlides.length}`;
        }
    }

    function openLightbox(index) {
        if (!lightbox) return;
        renderLightboxSlide(index);
        lightbox.classList.add('show');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        if (!lightbox) return;
        lightbox.classList.remove('show');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    slideTriggers.forEach(trigger => {
        const handleOpen = () => {
            const idx = parseInt(trigger.getAttribute('data-slide-index'), 10);
            if (!Number.isNaN(idx)) {
                openLightbox(idx);
            }
        };
        trigger.addEventListener('click', handleOpen);
        trigger.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleOpen();
            }
        });
    });

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener('click', () => renderLightboxSlide(currentSlideIndex - 1));
    if (lightboxNext) lightboxNext.addEventListener('click', () => renderLightboxSlide(currentSlideIndex + 1));

    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });
    }

    document.addEventListener('keydown', (e) => {
        if (!lightbox || !lightbox.classList.contains('show')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') renderLightboxSlide(currentSlideIndex - 1);
        if (e.key === 'ArrowRight') renderLightboxSlide(currentSlideIndex + 1);
    });
});

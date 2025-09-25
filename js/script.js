// ===== CONFIGURACIÓN INICIAL =====
// Esperamos a que el DOM esté completamente cargado antes de ejecutar el código
document.addEventListener('DOMContentLoaded', function() {
    console.log('Portafolio de Laura Mendoza cargado correctamente');
    
    // Inicializamos todas las funcionalidades
    initNavigation();
    initContactForm();
    initScrollEffects();
    initAnimations();
});

// ===== NAVEGACIÓN SUAVE =====
function initNavigation() {
    // Obtenemos todos los enlaces de navegación
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Añadimos un evento click a cada enlace
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); // Prevenimos el comportamiento por defecto
            
            // Obtenemos el ID de la sección a la que queremos ir
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Calculamos la posición de la sección (restando la altura de la navbar)
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetSection.offsetTop - navbarHeight;
                
                // Hacemos scroll suave hasta la sección
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== FORMULARIO DE CONTACTO =====
function initContactForm() {
    // Obtenemos el formulario de contacto
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        // Añadimos un evento para cuando se envíe el formulario
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevenimos el envío por defecto del formulario
            
            // Obtenemos los datos del formulario
            const formData = new FormData(this);
            const nombre = formData.get('nombre');
            const email = formData.get('email');
            const mensaje = formData.get('mensaje');
            
            // Validamos que todos los campos estén llenos
            if (!nombre || !email || !mensaje) {
                showMessage('Por favor, completa todos los campos del formulario.', 'error');
                return;
            }
            
            // Validamos el formato del email
            if (!isValidEmail(email)) {
                showMessage('Por favor, ingresa un email válido.', 'error');
                return;
            }
            
            // Simulamos el envío del formulario
            simulateFormSubmission(nombre, email, mensaje);
        });
    }
}

// ===== VALIDACIÓN DE EMAIL =====
function isValidEmail(email) {
    // Expresión regular para validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ===== SIMULACIÓN DE ENVÍO DEL FORMULARIO =====
function simulateFormSubmission(nombre, email, mensaje) {
    // Mostramos un mensaje de carga
    showMessage('Enviando mensaje...', 'loading');
    
    // Simulamos un delay de 2 segundos (como si fuera una petición real)
    setTimeout(() => {
        // Mensaje de éxito en consola (como se solicitó)
        console.log('Formulario enviado correctamente');
        console.log('Datos del formulario:', {
            nombre: nombre,
            email: email,
            mensaje: mensaje,
            timestamp: new Date().toISOString()
        });
        
        // Mostramos mensaje de éxito al usuario
        showMessage('¡Mensaje enviado correctamente! Te contactaremos pronto.', 'success');
        
        // Limpiamos el formulario
        document.getElementById('contactForm').reset();
        
    }, 2000);
}

// ===== SISTEMA DE MENSAJES =====
function showMessage(text, type) {
    // Removemos cualquier mensaje anterior
    const existingMessage = document.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Creamos el elemento del mensaje
    const messageDiv = document.createElement('div');
    messageDiv.className = `form-message form-message-${type}`;
    messageDiv.textContent = text;
    
    // Añadimos estilos según el tipo de mensaje
    messageDiv.style.cssText = `
        padding: 1rem;
        margin: 1rem 0;
        border-radius: 8px;
        font-weight: 500;
        text-align: center;
        transition: all 0.3s ease;
    `;
    
    // Colores según el tipo
    switch(type) {
        case 'success':
            messageDiv.style.backgroundColor = '#D1FAE5';
            messageDiv.style.color = '#065F46';
            messageDiv.style.border = '1px solid #A7F3D0';
            break;
        case 'error':
            messageDiv.style.backgroundColor = '#FEE2E2';
            messageDiv.style.color = '#991B1B';
            messageDiv.style.border = '1px solid #FCA5A5';
            break;
        case 'loading':
            messageDiv.style.backgroundColor = '#DBEAFE';
            messageDiv.style.color = '#1E40AF';
            messageDiv.style.border = '1px solid #93C5FD';
            break;
    }
    
    // Insertamos el mensaje después del formulario
    const form = document.getElementById('contactForm');
    form.parentNode.insertBefore(messageDiv, form.nextSibling);
    
    // Removemos el mensaje después de 5 segundos (excepto loading)
    if (type !== 'loading') {
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.remove();
            }
        }, 5000);
    }
}

// ===== EFECTOS DE SCROLL =====
function initScrollEffects() {
    // Añadimos un efecto a la navbar cuando se hace scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        const scrolled = window.pageYOffset;
        
        if (scrolled > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });
}

// ===== ANIMACIONES AL SCROLL =====
function initAnimations() {
    // Creamos un observer para animar elementos cuando entran en vista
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
    
    // Observamos las tarjetas de experiencia y proyectos
    const animatedElements = document.querySelectorAll('.experience-card, .project-card');
    animatedElements.forEach(element => {
        // Configuramos el estado inicial
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        
        // Añadimos el elemento al observer
        observer.observe(element);
    });
}

// ===== EFECTOS HOVER MEJORADOS =====
document.addEventListener('DOMContentLoaded', function() {
    // Añadimos efectos hover a los botones
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Añadimos efectos hover a las tarjetas
    const cards = document.querySelectorAll('.experience-card, .project-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// ===== FUNCIONALIDADES ADICIONALES =====
// Función para mostrar/ocultar el menú en dispositivos móviles
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('active');
}

// Función para cerrar el menú móvil al hacer click en un enlace
function closeMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.remove('active');
}

// Añadimos un listener para el resize de la ventana
window.addEventListener('resize', function() {
    // Cerramos el menú móvil si se redimensiona la ventana
    closeMobileMenu();
});

// ===== UTILIDADES =====
// Función para hacer scroll suave a cualquier elemento
function smoothScrollTo(elementId) {
    const element = document.querySelector(elementId);
    if (element) {
        const navbarHeight = document.querySelector('.navbar').offsetHeight;
        const targetPosition = element.offsetTop - navbarHeight;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// Función para mostrar información de debug (solo en desarrollo)
function debugInfo() {
    console.log('=== INFORMACIÓN DE DEBUG ===');
    console.log('Navegador:', navigator.userAgent);
    console.log('Resolución:', window.innerWidth + 'x' + window.innerHeight);
    console.log('Elementos del formulario:', document.querySelectorAll('#contactForm input, #contactForm textarea').length);
    console.log('Tarjetas de experiencia:', document.querySelectorAll('.experience-card').length);
    console.log('Tarjetas de proyectos:', document.querySelectorAll('.project-card').length);
}

// Ejecutamos la información de debug al cargar (solo en desarrollo)
if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    debugInfo();
}

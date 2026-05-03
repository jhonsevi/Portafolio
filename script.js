document.addEventListener('DOMContentLoaded', () => {

    /* =========================================================
       0. INICIALIZAR ANIMACIONES AOS (Animate On Scroll)
       ========================================================= */
    AOS.init({
        duration: 800, // Duración de las animaciones en ms
        once: true,    // Si es true, la animación ocurre solo una vez al bajar
        offset: 100    // Desplazamiento desde abajo para iniciar la animación
    });

    /* =========================================================
       1. EFECTO BLUR EN PORTAFOLIO
       ========================================================= */
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    const blurOverlay = document.getElementById('page-blur-overlay');

    portfolioItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            blurOverlay.classList.add('active');
            item.classList.add('active-item');
        });
        item.addEventListener('mouseleave', () => {
            blurOverlay.classList.remove('active');
            item.classList.remove('active-item');
        });
    });

    /* =========================================================
       2. VALIDACIÓN FORMULARIO DE CONTACTO
       ========================================================= */
    const form = document.getElementById('contactoForm');
    const inputNombre = document.getElementById('nombre');
    const inputCorreo = document.getElementById('correo');
    const inputTelefono = document.getElementById('telefono');
    const inputMensaje = document.getElementById('mensaje');
    const btnEnviar = document.getElementById('btnEnviar');

    const regexLetras = /^[a-zA-ZÁ-ÿ\s]+$/;
    const regexNumeros = /^[0-9]+$/;
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const validarFormulario = () => {
        const valNombre = inputNombre.value.trim();
        const valCorreo = inputCorreo.value.trim();
        const valTelefono = inputTelefono.value.trim();
        const valMensaje = inputMensaje.value.trim();

        const esNombreValido = regexLetras.test(valNombre) && valNombre.length > 0;
        const esCorreoValido = regexEmail.test(valCorreo);
        const esTelefonoValido = regexNumeros.test(valTelefono) && valTelefono.length > 5;
        const esMensajeValido = valMensaje.length > 0;

        if (esNombreValido && esCorreoValido && esTelefonoValido && esMensajeValido) {
            btnEnviar.disabled = false;
        } else {
            btnEnviar.disabled = true;
        }
    };

    inputNombre.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/[^a-zA-ZÁ-ÿ\s]/g, '');
        validarFormulario();
    });

    inputTelefono.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/[^0-9]/g, '');
        validarFormulario();
    });

    inputCorreo.addEventListener('input', validarFormulario);
    inputMensaje.addEventListener('input', validarFormulario);

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('¡Mensaje enviado con éxito!');
        form.reset();
        validarFormulario();
    });

});
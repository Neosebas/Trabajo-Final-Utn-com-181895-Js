// Efecto visual del fondo. No contiene soluciones de la evaluación.
const mesh = document.querySelector('.mesh');
const movimientoReducido = window.matchMedia('(prefers-reduced-motion: reduce)');

let framePendiente = false;

function actualizarParallax() {
    framePendiente = false;
    if (movimientoReducido.matches) return;

    // Limitamos el desplazamiento para que el fondo nunca deje zonas vacías.
    const desplazamiento = Math.min(window.scrollY, 1500);
    mesh.style.setProperty('--movimiento-violeta', desplazamiento * -0.09 + 'px');
    mesh.style.setProperty('--movimiento-azul', desplazamiento * 0.065 + 'px');
    mesh.style.setProperty('--movimiento-verde', desplazamiento * -0.045 + 'px');
}

function solicitarParallax() {
    if (movimientoReducido.matches || framePendiente) return;
    framePendiente = true;
    requestAnimationFrame(actualizarParallax);
}

function configurarMovimiento() {
    if (movimientoReducido.matches) {
        window.removeEventListener('scroll', solicitarParallax);
        mesh.style.removeProperty('--movimiento-violeta');
        mesh.style.removeProperty('--movimiento-azul');
        mesh.style.removeProperty('--movimiento-verde');
    } else {
        window.addEventListener('scroll', solicitarParallax, { passive: true });
        solicitarParallax();
    }
}

if (mesh) {
    configurarMovimiento();
    movimientoReducido.addEventListener('change', configurarMovimiento);
}


document.querySelectorAll('[data-password]').forEach(boton => {

    const input = document.getElementById(boton.dataset.password);

    function cambiarVisibilidad(visible) {

        input.type = visible ? 'text' : 'password';

        boton.classList.toggle('formulario__ver--activo', visible);

        boton.setAttribute(
            'aria-label',
            visible ? 'Ocultar contraseña' : 'Mostrar contraseña'
        );

    }

    boton.addEventListener('click', () => {

        cambiarVisibilidad(input.type === 'password');

    });

    if (input.form) {

        input.form.addEventListener('reset', () => {

            cambiarVisibilidad(false);

        });

    }

});
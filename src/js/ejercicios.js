// ================================================
// 1. Diccionario
// ================================================

const diccionario = [
    {
        palabra: "peregrino",
        definicion: "Persona que anda o viaja por tierras extrañas que presentan dificultades."
    },
    {
        palabra: "berenjena",
        definicion: "Planta de fruto comestible, generalmente anual, del género Solanum dentro de la familia de las solanáceas."
    },
    {
        palabra: "bucle",
        definicion: "Secuencia de instrucciones de código que se ejecuta repetidas veces. Curva en forma de rizo que se forma en determinadas cosas."
    },
    {
        palabra: "estetoscopio",
        definicion: "Instrumento médico que sirve para explorar los sonidos producidos por los órganos de las cavidades del pecho y del abdomen."
    },
    {
        palabra: "recoleccion",
        definicion: "Acción o actividad de recolectar los frutos de la tierra. Conjunto de frutos recolectados."
    }
];

// Seleccionar elementos HTML
const formDiccionario = document.querySelector('#formDiccionario');
const inputPalabra = document.querySelector('#palabra');
const resultadoDiccionario = document.querySelector('#recuadroCeleste .resultado__texto');

// Buscar la definición
function buscarDefinicion(palabra) {

    const palabraBuscada = palabra.trim().toLowerCase();

    const resultado = diccionario.find(
        elemento => elemento.palabra === palabraBuscada
    );

    if (resultado) {
        return resultado.definicion;
    }

    return 'lo sentimos, nuestro diccionario no dispone de esta esta definición por el momento';
}

// Escuchar el envío del formulario
formDiccionario.addEventListener('submit', (event) => {

    event.preventDefault();

    resultadoDiccionario.textContent = buscarDefinicion(inputPalabra.value);

});


// ================================================
// 2. Comprando muebles
// ================================================

const botonComprar = document.querySelector('#comprarItem');
const botonSacar = document.querySelector('#sacarItem');
const botonCarrito = document.querySelector('#abrirCarrito');
const contadorCarrito = document.querySelector('#contador');
const totalCompra = document.querySelector('#totalCompra');

const precioSilla = Number(
    document.querySelector('#precioProducto').textContent
);

let cantidadCarrito = 0;

// Actualizar carrito
function actualizarCarrito() {

    const total = cantidadCarrito * precioSilla;

    contadorCarrito.textContent = cantidadCarrito;
    totalCompra.textContent = `$${total}`;

    // Actualizar ventana emergente si está abierta
    const resumen = document.querySelector('#resumenCarrito');

    if (resumen) {

        resumen.hidden = cantidadCarrito === 0;

        document.querySelector('#carritoVacio').hidden =
            cantidadCarrito > 0;

        document.querySelector('#cantidadModal').textContent =
            cantidadCarrito;

        document.querySelector('#totalModal').textContent =
            `$${total}`;

        Swal.getConfirmButton().disabled = cantidadCarrito === 0;

    }

}

// Agregar producto
function comprarProducto() {

    cantidadCarrito++;

    actualizarCarrito();

}

// Quitar una unidad
function sacarProducto() {

    if (cantidadCarrito > 0) {

        cantidadCarrito--;

        actualizarCarrito();

    }

}

// Vaciar carrito
function vaciarCarrito() {

    cantidadCarrito = 0;

    actualizarCarrito();

}

// Mostrar ventana del carrito
function mostrarCarrito() {

    Swal.fire({

        title: 'Mi carrito',

        width: 600,

        showCloseButton: true,
        showCancelButton: true,

        confirmButtonText: 'Finalizar compra',
        cancelButtonText: 'Seguir comprando',

        html: `
            <div class="carrito-modal">

                <p id="carritoVacio">
                    Tu carrito está vacío
                </p>

                <div id="resumenCarrito">

                    <div class="carrito-modal__producto">

                        <img class="carrito-modal__imagen"
                             src="./imagenes/silla.jpg"
                             alt="Silla Living">

                        <div class="carrito-modal__detalle">

                            <h3>Silla Living</h3>

                            <p>Precio unitario: $${precioSilla}</p>

                            <div class="carrito-modal__cantidad">

                                <button type="button" id="modalRestar">
                                    −
                                </button>

                                <span id="cantidadModal"
                                      aria-live="polite"></span>

                                <button type="button" id="modalSumar">
                                    +
                                </button>

                            </div>

                            <button type="button" id="modalEliminar">
                                Eliminar producto
                            </button>

                        </div>

                    </div>

                    <div class="carrito-modal__total">
                        <strong>Total:</strong>
                        <strong id="totalModal"></strong>
                    </div>

                </div>

            </div>
        `,

        didOpen: () => {

            document.querySelector('#modalSumar')
                .addEventListener('click', comprarProducto);

            document.querySelector('#modalRestar')
                .addEventListener('click', sacarProducto);

            document.querySelector('#modalEliminar')
                .addEventListener('click', vaciarCarrito);

            actualizarCarrito();

        }

    }).then(resultado => {

        if (resultado.isConfirmed && cantidadCarrito > 0) {

            const total = cantidadCarrito * precioSilla;

            vaciarCarrito();

            Swal.fire({
                title: '¡Compra completada!',
                text: `Compra simulada por un total de $${total}`,
                icon: 'success'
            });

        }

    });

}

// Eventos principales
botonComprar.addEventListener('click', comprarProducto);

botonSacar.addEventListener('click', sacarProducto);

botonCarrito.addEventListener('click', mostrarCarrito);


// ================================================
// 3. Sumando productos al stock
// ================================================

const adminUsuario = 'Cosme Fulanito';
const adminPassword = 'Admin123';

const productosAdministrador = [
    {
        nombreProducto: 'remera',
        precio: 2500,
        stock: 40
    },
    {
        nombreProducto: 'buzo',
        precio: 5750,
        stock: 32
    }
];

// Elementos HTML
const formAdministrador = document.querySelector('#formAdministrador');
const inputUsuarioAdmin = document.querySelector('#usuarioAdministrador');
const inputPasswordAdmin = document.querySelector('#passwordAdministrador');
const resultadoAdmin = document.querySelector('#resultadoAdministrador .resultado__texto');

// Validar administrador
function validarAdministrador(usuario, password) {

    return usuario.trim() === adminUsuario &&
        password === adminPassword;

}

// Validar y crear producto
function crearProducto(nombre, precioIngresado, stockIngresado) {

    const nombreProducto = nombre.trim();
    const precio = Number(precioIngresado.replace(',', '.'));
    const stock = Number(stockIngresado);

    if (
        nombreProducto === '' ||
        precioIngresado.trim() === '' ||
        stockIngresado.trim() === '' ||
        !Number.isFinite(precio) ||
        precio < 0 ||
        !Number.isInteger(stock) ||
        stock < 0
    ) {
        return null;
    }

    return {
        nombreProducto,
        precio,
        stock
    };

}

// Método clásico solicitado en la consigna
function solicitarProducto() {

    const nombre = prompt('Nombre del producto:');
    if (nombre === null) return null;

    const precio = prompt('Precio del producto:');
    if (precio === null) return null;

    const stock = prompt('Cantidad en stock:');
    if (stock === null) return null;

    const producto = crearProducto(nombre, precio, stock);

    if (!producto) {

        Swal.fire({
            title: 'Datos incorrectos',
            text: 'Revisá los datos ingresados.',
            icon: 'error'
        });

    }

    return producto;

}

// Formulario moderno con SweetAlert2
async function solicitarProductoModal() {

    const resultado = await Swal.fire({

        title: 'Agregar nuevo producto',

        html: `
            <div>
                <label for="modalNombre">Nombre del producto</label>

                <input type="text"
                       id="modalNombre"
                       class="swal2-input"
                       placeholder="Ej. Pantalón">
            </div>

            <div>
                <label for="modalPrecio">Precio</label>

                <input type="number"
                       id="modalPrecio"
                       class="swal2-input"
                       min="0"
                       step="0.01"
                       placeholder="15000">
            </div>

            <div>
                <label for="modalStock">Cantidad en stock</label>

                <input type="number"
                       id="modalStock"
                       class="swal2-input"
                       min="0"
                       step="1"
                       placeholder="20">
            </div>
        `,

        showCancelButton: true,
        showDenyButton: true,

        confirmButtonText: 'Agregar producto',
        cancelButtonText: 'Cancelar',
        denyButtonText: 'Modo clásico',

        focusConfirm: false,

        // Navegación entre campos con Enter
        didOpen: (popup) => {

            const campos = popup.querySelectorAll(
                '#modalNombre, #modalPrecio, #modalStock'
            );

            campos[0].focus();

            campos.forEach((campo, indice) => {

                campo.addEventListener('keydown', (event) => {

                    if (event.key === 'Enter') {

                        event.preventDefault();
                        event.stopPropagation();

                        const siguienteCampo = campos[indice + 1];

                        if (siguienteCampo) {

                            siguienteCampo.focus();

                        } else {

                            Swal.clickConfirm();

                        }

                    }

                });

            });

        },

        // Validar los datos antes de guardar
        preConfirm: () => {

            const nombre = document.querySelector('#modalNombre').value;
            const precio = document.querySelector('#modalPrecio').value;
            const stock = document.querySelector('#modalStock').value;

            const producto = crearProducto(nombre, precio, stock);

            if (!producto) {

                Swal.showValidationMessage(
                    'Completá correctamente todos los campos.'
                );

                return false;

            }

            return producto;

        }

    });

    if (resultado.isDenied) {
        return solicitarProducto();
    }

    if (resultado.isConfirmed) {
        return resultado.value;
    }

    return null;

}

// Evento del formulario
formAdministrador.addEventListener('submit', async (event) => {

    event.preventDefault();

    const administradorValido = validarAdministrador(
        inputUsuarioAdmin.value,
        inputPasswordAdmin.value
    );

    inputPasswordAdmin.value = '';

    if (!administradorValido) {

        Swal.fire({
            title: 'Acceso denegado',
            text: 'Usuario o contraseña incorrectos.',
            icon: 'error'
        });

        return;

    }

    const nuevoProducto = await solicitarProductoModal();

    if (nuevoProducto === null) {

        resultadoAdmin.textContent = 'No se agregó ningún producto.';

        return;

    }

    // Agregar producto al array
    productosAdministrador.push(nuevoProducto);

    resultadoAdmin.textContent =
        `Producto agregado: ${nuevoProducto.nombreProducto}`;

    Swal.fire({
        title: 'Producto agregado',
        text: `Precio: $${nuevoProducto.precio} | Stock: ${nuevoProducto.stock}`,
        icon: 'success'
    });

    formAdministrador.reset();

    console.table(productosAdministrador);

});

// ================================================
// 4. Jugando con la canción
// ================================================

let cancion = ['mi', 'barba', 'tiene', 'tres', 'pelos'];

const cancionOriginal = [...cancion];

// Elementos HTML
const formCancion = document.querySelector('#formCancion');
const inputCancion = document.querySelector('#inputCancion');
const fraseCancion = document.querySelector('#fraseCancion');
const resultadoCancion = document.querySelector('#resultadoCancion');
const botonRestaurar = document.querySelector('#restaurarCancion');

// Mostrar la frase
function mostrarCancion() {

    fraseCancion.textContent = cancion.join(' ');

}

// Eliminar una palabra
function sacarPalabra(palabra) {

    const indice = cancion.indexOf(palabra.trim().toLowerCase());

    if (indice === -1) {
        return false;
    }

    cancion.splice(indice, 1);

    mostrarCancion();

    return true;

}

// Mostrar palabras disponibles en SweetAlert2
async function elegirPalabraDisponible(palabra) {

    if (cancion.length === 0) {

        await Swal.fire({
            title: 'No quedan palabras',
            text: 'Restaurá la frase para volver a jugar.',
            icon: 'info'
        });

        return null;

    }

    const opciones = {};

    cancion.forEach(elemento => {

        opciones[elemento] = elemento;

    });

    const resultado = await Swal.fire({

        title: 'Palabra no encontrada',

        text: `La palabra "${palabra}" no está en la frase. Elegí una de las disponibles.`,

        icon: 'warning',

        input: 'select',

        inputOptions: opciones,

        inputPlaceholder: 'Seleccioná una palabra',

        showCancelButton: true,

        confirmButtonText: 'Sacar palabra',

        cancelButtonText: 'Cancelar',

        inputValidator: (valor) => {

            if (!valor) {
                return 'Tenés que seleccionar una palabra.';
            }

        }

    });

    return resultado.isConfirmed ? resultado.value : null;

}

// Restaurar la frase original
function restaurarCancion() {

    cancion = [...cancionOriginal];

    mostrarCancion();

    resultadoCancion.textContent = 'Frase restaurada correctamente.';

    formCancion.reset();

}

// Evento del formulario
formCancion.addEventListener('submit', async (event) => {

    event.preventDefault();

    let palabra = inputCancion.value.trim();

    if (!sacarPalabra(palabra)) {

        const seleccion = await elegirPalabraDisponible(palabra);

        if (seleccion === null) {

            resultadoCancion.textContent = 'No se eliminó ninguna palabra.';

            inputCancion.focus();

            return;

        }

        palabra = seleccion;

        sacarPalabra(palabra);

    }

    resultadoCancion.textContent = cancion.length === 0
        ? 'Ya no quedan palabras. Podés restaurar la frase.'
        : `Eliminaste la palabra "${palabra}".`;

    formCancion.reset();

    inputCancion.focus();

});

// Evento para restaurar
botonRestaurar.addEventListener('click', restaurarCancion);

// Mostrar frase inicial
mostrarCancion();

// ================================================
// 5. Día y noche
// ================================================

const tituloNoche = document.querySelector('#tituloNoche');
const murcielago = document.querySelector('#murcielago');

// Previsualizar el modo contrario
tituloNoche.addEventListener('pointerenter', (event) => {

    if (event.pointerType !== 'touch') {

        const activo = tituloNoche.classList.contains('escena__titulo--activo');

        document.body.classList.toggle('modo-noche', !activo);

        murcielago.hidden = activo;
    }

});

// Volver al modo fijado
tituloNoche.addEventListener('pointerleave', (event) => {

    if (event.pointerType !== 'touch') {

        const activo = tituloNoche.classList.contains('escena__titulo--activo');

        document.body.classList.toggle('modo-noche', activo);

        murcielago.hidden = true;
    }

});

// Fijar o desactivar el modo noche
tituloNoche.addEventListener('click', () => {

    const activo = tituloNoche.classList.toggle('escena__titulo--activo');

    document.body.classList.toggle('modo-noche', activo);

    murcielago.hidden = !activo;

    tituloNoche.textContent = activo ? 'Día' : 'Noche';

    tituloNoche.setAttribute('aria-pressed', String(activo));

});

// ================================================
// 6. Gestión de turnos
// ================================================

// Turnos proporcionados por la consigna
const turnos = [
    {
        especialidad: 'Cardiología',
        paciente: 'Marcos González',
        diaturno: 1,
        horario: '09:30'
    },
    {
        especialidad: 'Dermatología',
        paciente: 'Juana Pérez',
        diaturno: 3,
        horario: '11:00'
    },
    {
        especialidad: 'Pediatría',
        paciente: 'Lucio Fernández',
        diaturno: 4,
        horario: '15:45'
    },
    {
        especialidad: 'Traumatología',
        paciente: 'Carla Ruiz',
        diaturno: 5,
        horario: '08:15'
    }
];

const diasSemana = [
    'Lunes',
    'Martes',
    'Miércoles',
    'Jueves',
    'Viernes',
    'Sábado',
    'Domingo'
];

// Elementos HTML
const formEspecialidad = document.querySelector('#formEspecialidad');
const formProximoTurno = document.querySelector('#formProximoTurno');
const selectEspecialidad = document.querySelector('#especialidad');
const selectDiaActual = document.querySelector('#diaActual');
const resultadoTurnos = document.querySelector('#resultadoTurnos .resultado__texto');

// Filtrar turnos por especialidad
function filtrarTurnos(especialidad) {

    const encontrados = turnos.filter(
        turno => turno.especialidad === especialidad
    );

    if (encontrados.length === 0) {

        return 'No se poseen turnos agendados para la especialidad solicitada';

    }

    return encontrados;

}

// Obtener el próximo turno
function obtenerProximoTurno(diaActual) {

    let proximoTurno = null;
    let menorDistancia = Infinity;

    for (const turno of turnos) {

        const distancia =
            (turno.diaturno - diaActual + 7) % 7 || 7;

        if (
            distancia < menorDistancia ||
            (distancia === menorDistancia &&
                proximoTurno &&
                turno.horario < proximoTurno.horario)
        ) {

            menorDistancia = distancia;

            proximoTurno = turno;

        }

    }

    return proximoTurno;

}

// Mostrar resultados en SweetAlert2
function mostrarResultadoTurnos(resultado, titulo) {

    if (typeof resultado === 'string') {

        resultadoTurnos.textContent = resultado;

        Swal.fire({
            title: 'Sin turnos disponibles',
            text: resultado,
            icon: 'info'
        });

        return;

    }

    const lista = Array.isArray(resultado)
        ? resultado
        : [resultado];

    const contenido = lista.map(turno => {

        return `
            <div>
                <h3>${turno.especialidad}</h3>

                <p>
                    <strong>Paciente:</strong>
                    ${turno.paciente}
                </p>

                <p>
                    <strong>Día:</strong>
                    ${diasSemana[turno.diaturno - 1]}
                </p>

                <p>
                    <strong>Horario:</strong>
                    ${turno.horario}
                </p>
            </div>
        `;

    }).join('<hr>');

    resultadoTurnos.textContent =
        `Turnos encontrados: ${lista.length}`;

    Swal.fire({
        title: titulo,
        html: contenido,
        icon: 'info',
        confirmButtonText: 'Aceptar'
    });

}

// Evento para buscar por especialidad
formEspecialidad.addEventListener('submit', (event) => {

    event.preventDefault();

    const resultado = filtrarTurnos(selectEspecialidad.value);

    mostrarResultadoTurnos(resultado, 'Turnos por especialidad');

});

// Evento para buscar el próximo turno
formProximoTurno.addEventListener('submit', (event) => {

    event.preventDefault();

    const diaActual = Number(selectDiaActual.value);

    const resultado = obtenerProximoTurno(diaActual);

    mostrarResultadoTurnos(resultado, 'Próximo turno');

});

// ================================================
// 7. Confirmando contraseña
// ================================================

const formContrasena = document.querySelector('#formContrasena');
const inputPass1 = document.querySelector('#pass1');
const inputPass2 = document.querySelector('#pass2');
const resultadoContrasena = document.querySelector('#resultadoContrasena');
const requisitosContrasena = document.querySelectorAll('#requisitos [data-regla]');

// Validaciones de la contraseña
function validarContrasena(contrasena, confirmacion) {

    const simbolos = ['!', '$', '*'];

    return {
        longitud: contrasena.length >= 9,

        simbolo: simbolos.some(
            simbolo => contrasena.includes(simbolo)
        ),

        coincidencia: contrasena !== '' &&
                      contrasena === confirmacion
    };

}

// Actualizar requisitos mientras el usuario escribe
function actualizarRequisitos() {

    const validaciones = validarContrasena(
        inputPass1.value,
        inputPass2.value
    );

    requisitosContrasena.forEach(requisito => {

        const regla = requisito.dataset.regla;

        requisito.classList.toggle(
            'requisitos__item--valido',
            validaciones[regla]
        );

    });

}

// Validación en tiempo real
inputPass1.addEventListener('input', actualizarRequisitos);

inputPass2.addEventListener('input', actualizarRequisitos);

// Confirmar contraseña
formContrasena.addEventListener('submit', (event) => {

    event.preventDefault();

    const validaciones = validarContrasena(
        inputPass1.value,
        inputPass2.value
    );

    const errores = [];

    if (!validaciones.longitud) {

        errores.push('La contraseña debe tener al menos 9 caracteres.');

    }

    if (!validaciones.simbolo) {

        errores.push('Debe contener al menos uno de estos símbolos: !, $, *.');

    }

    if (!validaciones.coincidencia) {

        errores.push('Las contraseñas deben coincidir.');

    }

    if (errores.length > 0) {

        resultadoContrasena.textContent = 'Revisá los requisitos de la contraseña.';

        Swal.fire({
            title: 'Contraseña incorrecta',
            icon: 'error',
            html: `
                <ul>
                    ${errores.map(error => `<li>${error}</li>`).join('')}
                </ul>
            `,
            confirmButtonText: 'Corregir'
        });

        return;

    }

    resultadoContrasena.textContent = 'Contraseña validada correctamente.';

    Swal.fire({
        title: '¡Contraseña válida!',
        text: 'Cumple con todos los requisitos establecidos.',
        icon: 'success'
    });

});

// ================================================
// 8. Taller mecánico
// ================================================

const vehiculos = [];

// Elementos HTML
const formTaller = document.querySelector('#formTaller');
const inputMarca = document.querySelector('#marca');
const inputAnio = document.querySelector('#anio');
const inputTitular = document.querySelector('#titular');
const resultadoTaller = document.querySelector('#resultadoTaller .resultado__texto');
const botonVerVehiculos = document.querySelector('#verVehiculos');

// Agregar vehículo
function agregarVehiculo(marca, anio, titular) {

    if (
        marca == null ||
        anio == null ||
        titular == null ||
        marca === '' ||
        titular === ''
    ) {

        return 'No podemos agregar el vehículo ya que falta completar un dato';

    }

    if (
        typeof marca !== 'string' ||
        typeof titular !== 'string' ||
        !Number.isInteger(anio) ||
        anio < 1886
    ) {

        return 'Los datos del vehículo son incorrectos.';

    }

    const vehiculo = {
        marca: marca.trim(),
        anio,
        titular: titular.trim(),
        reparado: false
    };

    vehiculos.push(vehiculo);

    return vehiculo;

}

// Actualizar resumen del taller
function actualizarResumenTaller() {

    const pendientes = vehiculos.filter(
        vehiculo => !vehiculo.reparado
    ).length;

    resultadoTaller.textContent =
        `Vehículos registrados: ${vehiculos.length} | Pendientes: ${pendientes}`;

}

// Mostrar vehículos registrados
function mostrarVehiculos() {

    if (vehiculos.length === 0) {

        Swal.fire({
            title: 'Taller vacío',
            text: 'Todavía no hay vehículos registrados.',
            icon: 'info'
        });

        return;

    }

    Swal.fire({

        title: 'Vehículos registrados',

        width: 650,

        html: '<div id="vehiculosModal"></div>',

        confirmButtonText: 'Cerrar',

        didOpen: () => {

            const lista = document.querySelector('#vehiculosModal');

            vehiculos.forEach(vehiculo => {

                const tarjeta = document.createElement('article');

                const datos = document.createElement('p');

                datos.textContent =
                    `${vehiculo.marca} ${vehiculo.anio} - ${vehiculo.titular}`;

                const estado = document.createElement('p');

                const boton = document.createElement('button');

                boton.type = 'button';

                boton.className = 'boton boton--primario';

                function actualizarEstado() {

                    estado.textContent = vehiculo.reparado
                        ? 'Estado: Reparado'
                        : 'Estado: Pendiente';

                    boton.textContent = vehiculo.reparado
                        ? 'Marcar pendiente'
                        : 'Marcar reparado';

                    actualizarResumenTaller();

                }

                boton.addEventListener('click', () => {

                    vehiculo.reparado = !vehiculo.reparado;

                    actualizarEstado();

                });

                actualizarEstado();

                tarjeta.append(datos, estado, boton);

                lista.append(tarjeta);

            });

        }

    });

}

// Registrar vehículo
formTaller.addEventListener('submit', (event) => {

    event.preventDefault();

    const marca = inputMarca.value.trim();
    const titular = inputTitular.value.trim();

    const anio = inputAnio.value === ''
        ? undefined
        : Number(inputAnio.value);

    const resultado = agregarVehiculo(marca, anio, titular);

    if (typeof resultado === 'string') {

        Swal.fire({
            title: 'No se pudo registrar',
            text: resultado,
            icon: 'error'
        });

        return;

    }

    actualizarResumenTaller();

    Swal.fire({
        title: 'Vehículo registrado',
        text: `${resultado.marca} ${resultado.anio} - ${resultado.titular}. Estado: Pendiente de reparación.`,
        icon: 'success'
    });

    formTaller.reset();

});

// Evento para consultar vehículos
botonVerVehiculos.addEventListener('click', mostrarVehiculos);

// ================================================
// 9. Modificando productos
// ================================================

// Inventario proporcionado por la consigna
const inventarioProductos = [
    {
        nombre: 'agenda 2026',
        precio: 35000,
        stock: 100
    },
    {
        nombre: 'cartuchera',
        precio: 11400,
        stock: 22
    },
    {
        nombre: 'pluma',
        precio: 30000,
        stock: 3
    },
    {
        nombre: 'crayones jumbo',
        precio: 4600,
        stock: 47
    },
    {
        nombre: 'cuaderno a4',
        precio: 8100,
        stock: 111
    }
];

// Elementos HTML
const formProductos = document.querySelector('#formProductos');
const selectProducto = document.querySelector('#nombreProducto');
const inputCantidad = document.querySelector('#cantidadProducto');
const stockDisponible = document.querySelector('#stockDisponible');
const resultadoProductos = document.querySelector('#resultadoProductos .resultado__texto');
const botonInventario = document.querySelector('#verInventario');

// Buscar producto
function buscarProductoInventario(nombre) {

    return inventarioProductos.find(
        producto => producto.nombre === nombre
    );

}

// Validar una salida de stock
function validarSalidaStock(producto, cantidad) {

    if (!producto) {
        return 'Seleccioná un producto válido.';
    }

    if (!Number.isInteger(cantidad) || cantidad <= 0) {
        return 'Ingresá una cantidad válida mayor a cero.';
    }

    if (cantidad > producto.stock) {

        return `Stock insuficiente. Solo quedan ${producto.stock} unidades.`;

    }

    return null;

}

// Modificar stock
function modificarStock(nombre, cantidad) {

    const producto = buscarProductoInventario(nombre);

    const error = validarSalidaStock(producto, cantidad);

    if (error) {
        return error;
    }

    producto.stock -= cantidad;

    if (producto.stock === 0) {

        return `Nos quedamos sin el producto ${producto.nombre}, reponer!`;

    }

    return `Cantidad restante del producto ${producto.nombre}: ${producto.stock}`;

}

// Mostrar stock y precio disponible
function actualizarStockDisponible() {

    const producto = buscarProductoInventario(selectProducto.value);

    if (producto) {

        stockDisponible.textContent =
            `Stock disponible: ${producto.stock} unidades | Precio: $${producto.precio.toLocaleString('es-AR')}`;

        inputCantidad.max = producto.stock;

    } else {

        stockDisponible.textContent = 'Seleccioná un producto para consultar su stock.';

        inputCantidad.removeAttribute('max');

    }

}

// Mostrar inventario completo
function mostrarInventario() {

    const filas = inventarioProductos.map(producto => {

        let estado = 'Disponible';
        let clase = 'inventario-modal__stock--disponible';

        if (producto.stock === 0) {

            estado = 'Agotado';
            clase = 'inventario-modal__stock--agotado';

        } else if (producto.stock <= 5) {

            estado = 'Stock bajo';
            clase = 'inventario-modal__stock--bajo';

        }

        return `
            <tr>
                <td>${producto.nombre}</td>
                <td>$${producto.precio.toLocaleString('es-AR')}</td>
                <td>${producto.stock}</td>
                <td class="${clase}">${estado}</td>
            </tr>
        `;

    }).join('');

    Swal.fire({

        title: 'Inventario actual',

        width: 750,

        html: `
            <div class="inventario-modal">

                <table class="inventario-modal__tabla">

                    <thead>
                        <tr>
                            <th>Producto</th>
                            <th>Precio</th>
                            <th>Stock</th>
                            <th>Estado</th>
                        </tr>
                    </thead>

                    <tbody>
                        ${filas}
                    </tbody>

                </table>

            </div>
        `,

        confirmButtonText: 'Cerrar inventario'

    });

}

// Consultar stock al seleccionar producto
selectProducto.addEventListener('change', actualizarStockDisponible);

// Abrir inventario
botonInventario.addEventListener('click', mostrarInventario);

// Descontar stock
formProductos.addEventListener('submit', async (event) => {

    event.preventDefault();

    const nombre = selectProducto.value;
    const cantidad = Number(inputCantidad.value);

    const producto = buscarProductoInventario(nombre);

    const error = validarSalidaStock(producto, cantidad);

    if (error) {

        Swal.fire({
            title: 'No se pudo descontar stock',
            text: error,
            icon: 'error'
        });

        return;

    }

    // Confirmar movimiento
    const confirmacion = await Swal.fire({

        title: 'Confirmar retiro de stock',

        text: `Vas a retirar ${cantidad} unidades de ${nombre}. Quedarán ${producto.stock - cantidad} unidades.`,

        icon: 'question',

        showCancelButton: true,

        confirmButtonText: 'Confirmar retiro',

        cancelButtonText: 'Cancelar'

    });

    if (!confirmacion.isConfirmed) {
        return;
    }

    const mensaje = modificarStock(nombre, cantidad);

    resultadoProductos.textContent = mensaje;

    actualizarStockDisponible();

    inputCantidad.value = '';

    Swal.fire({

        title: producto.stock === 0
            ? 'Producto agotado'
            : 'Stock actualizado',

        text: mensaje,

        icon: producto.stock === 0
            ? 'warning'
            : 'success'

    });

});

// ================================================
// 10. Veterinaria
// ================================================


// Pacientes proporcionados por la consigna
const pacientes = [
    {
        nombre: 'Pepito',
        edad: 2,
        tipo: 'perro',
        veterinario: 'Julia'
    },
    {
        nombre: 'Merlin',
        edad: 10,
        tipo: 'gato',
        veterinario: 'Marcos'
    },
    {
        nombre: 'Pipo',
        edad: 12,
        tipo: 'hamster',
        veterinario: 'Julia'
    },
    {
        nombre: 'Ara',
        edad: 4,
        tipo: 'perro',
        veterinario: 'Luciano'
    },
    {
        nombre: 'Berlin',
        edad: 8,
        tipo: 'gato',
        veterinario: 'Nora'
    },
    {
        nombre: 'Nino',
        edad: 3,
        tipo: 'perro',
        veterinario: 'Marcos'
    }
];

// Elementos HTML
const formVeterinaria = document.querySelector('#formVeterinaria');
const inputPaciente = document.querySelector('#paciente');
const inputVeterinario = document.querySelector('#veterinario');
const resultadoVeterinaria = document.querySelector('#resultadoVeterinaria .resultado__texto');
const botonVerPacientes = document.querySelector('#verPacientes');

// Normalizar nombres para las búsquedas
function normalizarNombreVeterinaria(nombre) {

    return nombre.trim().toLowerCase();

}

// Buscar paciente
function buscarPaciente(paciente, veterinario) {

    const encontrado = pacientes.find(
        elemento =>
            normalizarNombreVeterinaria(elemento.nombre) ===
            normalizarNombreVeterinaria(paciente)
    );

    if (!encontrado) {

        return `No se encuentra el paciente ${paciente} entre los pacientes de la veterinaria`;

    }

    if (
        normalizarNombreVeterinaria(encontrado.veterinario) !==
        normalizarNombreVeterinaria(veterinario)
    ) {

        return `El paciente ${paciente} no esta asignado entre los pacientes de ${veterinario}`;

    }

    return encontrado;

}

// Cargar las sugerencias de los inputs
function cargarOpcionesVeterinaria(lista, valores) {

    valores.forEach(valor => {

        const opcion = document.createElement('option');

        opcion.value = valor;

        lista.appendChild(opcion);

    });

}

// Cargar nombres de pacientes
cargarOpcionesVeterinaria(
    document.querySelector('#listaPacientes'),
    pacientes.map(paciente => paciente.nombre)
);

// Cargar veterinarios sin repetir nombres
cargarOpcionesVeterinaria(
    document.querySelector('#listaVeterinarios'),
    [...new Set(pacientes.map(paciente => paciente.veterinario))]
);

// Mostrar ficha individual
function mostrarFichaPaciente(paciente) {

    resultadoVeterinaria.textContent =
        `${paciente.nombre} - Veterinario: ${paciente.veterinario}`;

    Swal.fire({

        title: `Ficha de ${paciente.nombre}`,

        icon: 'info',

        html: `
            <div>

                <h3>Datos del paciente</h3>

                <p><strong>Nombre:</strong> ${paciente.nombre}</p>

                <p><strong>Edad:</strong> ${paciente.edad} años</p>

                <p><strong>Tipo:</strong> ${paciente.tipo}</p>

                <p><strong>Veterinario:</strong> ${paciente.veterinario}</p>

            </div>
        `,

        confirmButtonText: 'Cerrar ficha'

    });

}

// Mostrar listado completo
function mostrarPacientes() {

    const filas = pacientes.map(paciente => {

        return `
            <tr>

                <td>${paciente.nombre}</td>

                <td>${paciente.edad}</td>

                <td>${paciente.tipo}</td>

                <td>${paciente.veterinario}</td>

                <td>
                    <button class="boton boton--primario"
                            type="button"
                            data-ficha-paciente="${paciente.nombre}"
                            data-ficha-veterinario="${paciente.veterinario}">
                        Ver ficha
                    </button>
                </td>

            </tr>
        `;

    }).join('');

    Swal.fire({

        title: 'Pacientes registrados',

        width: 800,

        html: `
            <div class="inventario-modal">

                <table class="inventario-modal__tabla">

                    <thead>
                        <tr>
                            <th>Paciente</th>
                            <th>Edad</th>
                            <th>Tipo</th>
                            <th>Veterinario</th>
                            <th>Acción</th>
                        </tr>
                    </thead>

                    <tbody>
                        ${filas}
                    </tbody>

                </table>

            </div>
        `,

        confirmButtonText: 'Cerrar listado',

        didOpen: (popup) => {

            popup.querySelectorAll('[data-ficha-paciente]').forEach(boton => {

                boton.addEventListener('click', () => {

                    const paciente = buscarPaciente(
                        boton.dataset.fichaPaciente,
                        boton.dataset.fichaVeterinario
                    );

                    inputPaciente.value = paciente.nombre;
                    inputVeterinario.value = paciente.veterinario;

                    mostrarFichaPaciente(paciente);

                });

            });

        }

    });

}

// Buscar paciente desde el formulario
formVeterinaria.addEventListener('submit', (event) => {

    event.preventDefault();

    const paciente = inputPaciente.value.trim();
    const veterinario = inputVeterinario.value.trim();

    if (paciente === '' || veterinario === '') {

        Swal.fire({
            title: 'Datos incompletos',
            text: 'Ingresá el nombre del paciente y del veterinario.',
            icon: 'warning'
        });

        return;

    }

    const resultado = buscarPaciente(paciente, veterinario);

    if (typeof resultado === 'string') {

        resultadoVeterinaria.textContent = resultado;

        Swal.fire({
            title: 'No se encontró la ficha',
            text: resultado,
            icon: 'error'
        });

        return;

    }

    mostrarFichaPaciente(resultado);

});

// Consultar listado completo
botonVerPacientes.addEventListener('click', mostrarPacientes);
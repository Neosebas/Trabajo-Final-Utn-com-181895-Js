# Trabajo integrador de JavaScript

Proyecto final del curso de JavaScript de la UTN, desarrollado por Sebastián Serruto.

El proyecto reúne diez ejercicios interactivos que aplican los conocimientos del curso: arrays, objetos, funciones, eventos, validación de formularios y manipulación del DOM. Las actividades se presentan en una única página con una interfaz responsive.

## Ejercicios

| Nº | Ejercicio | Funcionalidades |
| --- | --- | --- |
| 1 | Diccionario | Búsqueda de palabras y sus definiciones. |
| 2 | Comprando muebles | Carrito con cantidades, total, eliminación de productos y compra simulada. |
| 3 | Sumando stock | Validación de credenciales de demostración y registro de productos mediante SweetAlert2 o `prompt()`. |
| 4 | Jugando con la canción | Eliminación de palabras, sugerencias cuando la búsqueda no coincide y restauración de la frase. |
| 5 | Día y noche | Cambio de apariencia global, vista previa mediante el mouse y fijación del modo con un clic. |
| 6 | Gestión de turnos | Filtro por especialidad y búsqueda del próximo turno, considerando el cambio de semana. |
| 7 | Confirmar contraseña | Validación en tiempo real de longitud, símbolos y coincidencia; visualización y ocultación de las contraseñas. |
| 8 | Taller mecánico | Registro de vehículos, consulta del listado y modificación del estado de reparación. |
| 9 | Modificando productos | Consulta del inventario, descuento de unidades, control de stock y alertas de disponibilidad. |
| 10 | Veterinaria | Búsqueda de pacientes y veterinarios asignados, sugerencias y consulta de fichas. |

## Tecnologías utilizadas

- HTML5 y JavaScript Vanilla.
- Sass (SCSS) y Gulp.
- Metodología BEM para la nomenclatura de clases CSS.
- CSS Grid y Flexbox.
- SweetAlert2 para formularios, confirmaciones y mensajes interactivos.
- Diseño responsive, Bento Grid, glassmorphism, gradient mesh y parallax.

## Instalación y ejecución

Se recomienda utilizar Node.js 24 LTS o una versión LTS compatible con las dependencias del proyecto.

1. Clonar o descargar el repositorio.
2. Abrir la carpeta del proyecto en Visual Studio Code.
3. Instalar las dependencias desde la terminal:

```bash
npm ci
```

4. Iniciar la compilación en modo desarrollo:

```bash
npm run dev
```

5. Abrir `index.html` en el navegador, por ejemplo mediante la extensión Live Server.

Gulp observa los cambios realizados en `src/scss/` y `src/js/`, compila los estilos y copia los archivos JavaScript a `build/`. También copia SweetAlert2 desde las dependencias de npm.

Para realizar una compilación única:

```bash
npm run build
```

Si los recursos compilados están incluidos en el repositorio, se puede abrir `index.html` sin instalar las dependencias.

## Estructura del proyecto

```text
trabajo-integrador-js/
├── index.html
├── imagenes/
├── src/
│   ├── js/
│   │   ├── app.js
│   │   └── ejercicios.js
│   └── scss/
│       ├── base/
│       ├── components/
│       ├── layout/
│       └── app.scss
├── build/
│   ├── css/
│   ├── js/
│   └── vendor/
├── gulpfile.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

- `src/js/app.js`: comportamiento general de la interfaz.
- `src/js/ejercicios.js`: lógica de los diez ejercicios.
- `src/scss/base/`: variables, mixins y estilos globales.
- `src/scss/layout/`: estructura general, fondo, Bento Grid y modo noche.
- `src/scss/components/`: formularios, ejercicios, resultados y modales.
- `build/`: archivos generados por Gulp. Las modificaciones deben realizarse en `src/`, no directamente en `build/`.

## Datos de prueba

Para acceder al ejercicio de administración del stock se utilizan los datos de prueba indicados en la consigna:

- **Usuario:** `Cosme Fulanito`
- **Contraseña:** `Admin123`

Son credenciales ficticias para uso académico; el proyecto no implementa autenticación real.

## Alcance

El proyecto es una aplicación educativa que se ejecuta en el navegador sin servidor ni base de datos. Los datos de los ejercicios se mantienen en memoria durante el uso de la página y se restablecen al recargarla. La compra del carrito es una simulación: no genera pedidos ni cobros reales.

## Autor

**Sebastián Serruto**  
Trabajo integrador del curso de JavaScript.

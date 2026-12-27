import { src, dest, watch, parallel, series } from 'gulp';
import * as dartSass from 'sass';
import gulpSass from 'gulp-sass';

const sass = gulpSass(dartSass);


export function js() {
    return src('src/js/*.js')
        .pipe(dest('build/js'));
}


export function librerias() {
    return src([
        'node_modules/sweetalert2/dist/sweetalert2.min.js',
        'node_modules/sweetalert2/dist/sweetalert2.min.css'
    ])
        .pipe(dest('build/vendor/sweetalert2'));
}


function compilarCss(compilador) {
    return src('src/scss/app.scss', { sourcemaps: true })
        .pipe(compilador)
        .pipe(dest('build/css', { sourcemaps: '.' }));
}


export function css() {
    return compilarCss(sass());
}


function cssEnDesarrollo() {
    return compilarCss(sass().on('error', sass.logError));
}


export function dev() {
    watch('src/scss/**/*.scss', cssEnDesarrollo);
    watch('src/js/**/*.js', js);
}


export const build = parallel(js, css, librerias);


export default series(
    parallel(js, cssEnDesarrollo, librerias),
    dev
);

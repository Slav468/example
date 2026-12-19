import gulp from 'gulp';
import postcss from 'gulp-postcss';
import gulpSass from 'gulp-sass';
import pimport from 'postcss-import';
import plumber from 'gulp-plumber';
import minmax from 'postcss-media-minmax';
import * as dartSass from 'sass';
import rigger from 'gulp-rigger';
import pug from 'gulp-pug';
import { deleteAsync } from 'del';
import browserSync from 'browser-sync';
import path from 'node:path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const { src, dest, watch, series, parallel } = gulp;
const sass = gulpSass(dartSass);

/* Paths */
const srcPath = './src/';
const distPath = './dist/';

const paths = {
  build: {
    html: distPath,
    js: distPath + 'js/',
    styles: distPath + 'css/',
    images: distPath + 'assets/images/',
    fonts: distPath + 'assets/fonts/',
    videos: distPath + 'assets/videos/'
  },
  src: {
    html: srcPath + '*.pug',
    js: srcPath + 'assets/js/*.js',
    vendorJs: srcPath + 'assets/js/vendor/*.js',
    styles: srcPath + 'assets/styles/style.scss',
    vendorStyles: srcPath + 'assets/styles/vendor/*.css',
    images: srcPath + 'assets/images/**/*.{jpg,png,svg,gif,ico,webp,webmanifest,xml,json}',
    fonts: srcPath + 'assets/fonts/**/*.{eot,woff,woff2,ttf,svg}',
    videos: srcPath + 'assets/videos/**/*.{mp4,webm}'
  },
  watch: {
    html: srcPath + '**/*.pug',
    js: srcPath + 'assets/js/**/*.js',
    vendorJs: srcPath + 'assets/js/vendor/*.js',
    styles: srcPath + '**/*.scss',
    vendorStyles: srcPath + 'assets/styles/vendor/*.css',
    images: srcPath + 'assets/images/**/*.{jpg,png,svg,glb,gif,ico,webp,webmanifest,xml,json}',
    fonts: srcPath + 'assets/fonts/**/*.{eot,woff,woff2,ttf,svg}',
    videos: srcPath + 'assets/videos/**/*.{mp4,webm}'
  },
  clean: distPath
};

/* Tasks */
function serve() {
  browserSync.init({
    server: {
      baseDir: distPath
    }
  });
}

function html(cb) {
  return src(paths.src.html, { base: srcPath })
    .pipe(
      pug({
        basedir: path.resolve(__dirname, 'src'),
        pretty: true,
        verbose: true
      })
    )
    .pipe(dest(paths.build.html))
    .pipe(browserSync.reload({ stream: true }));
}

function styles(cb) {
  return src(paths.src.styles, { base: srcPath + 'assets/styles/' })
    .pipe(
      sass({
        outputStyle: 'expanded'
      })
    )
    .pipe(postcss([pimport, minmax]))
    .pipe(dest(paths.build.styles))
    .pipe(browserSync.reload({ stream: true }));
}

function vendorStyles(cb) {
  return src(paths.src.vendorStyles)
    .pipe(dest(paths.build.styles))
    .pipe(browserSync.reload({ stream: true }));
}

function js(cb) {
  return src(paths.src.js, { base: srcPath + 'assets/js/' })
    .pipe(rigger())
    .pipe(dest(paths.build.js))
    .pipe(browserSync.reload({ stream: true }));
}

function vendorJs(cb) {
  return src(paths.src.vendorJs)
    .pipe(dest(paths.build.js))
    .pipe(browserSync.reload({ stream: true }));
}

function images(cb) {
  return src(paths.src.images)
    .pipe(dest(paths.build.images))
    .pipe(browserSync.reload({ stream: true }));
}

function videos(cb) {
  return src(paths.src.videos)
    .pipe(dest(paths.build.videos))
    .pipe(browserSync.reload({ stream: true }));
}

function fonts(cb) {
  return src(paths.src.fonts)
    .pipe(dest(paths.build.fonts))
    .pipe(browserSync.reload({ stream: true }));
}

export const clean = () => {
  return deleteAsync(paths.clean);
};

function watchFiles() {
  watch([paths.watch.html], html);
  watch([paths.watch.styles], styles);
  watch([paths.watch.vendorStyles], vendorStyles);
  watch([paths.watch.js], js);
  watch([paths.watch.vendorJs], vendorJs);
  watch([paths.watch.images], images);
  watch([paths.watch.videos], videos);
  watch([paths.watch.fonts], fonts);
}

const build = series(clean, parallel(html, js, vendorJs, styles, vendorStyles, images, videos, fonts));

const dev = parallel(build, watchFiles, serve);

/* Exports Tasks */
export { build, dev };

export default build;

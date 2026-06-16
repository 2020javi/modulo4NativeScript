'use strict';

// Service worker básico generado por Ionic (sw-toolbox).
// Habilitarlo desde index.html si se desea soporte offline / PWA.

importScripts('build/sw-toolbox.js');

self.toolbox.options.cache = {
  name: 'ionic-cache'
};

// pre-cache de archivos principales
self.toolbox.precache([
  './build/main.js',
  './build/vendor.js',
  './build/main.css',
  './build/polyfills.js',
  'index.html',
  'manifest.json'
]);

// estrategia dinámica de cache
self.toolbox.router.get('/build/*', self.toolbox.cacheFirst);
self.toolbox.router.get('/assets/*', self.toolbox.cacheFirst);

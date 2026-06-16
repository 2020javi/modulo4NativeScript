var webpackConfig = require('./webpack.test.js');

module.exports = function (config) {
  var _config = {
    basePath: '../',

    frameworks: ['jasmine'],

    files: [
      { pattern: './test-config/karma-test-shim.js', watched: true }
    ],

    preprocessors: {
      './test-config/karma-test-shim.js': ['webpack', 'sourcemap']
    },

    webpack: webpackConfig,

    webpackMiddleware: {
      stats: 'errors-only'
    },

    webpackServer: {
      noInfo: true
    },

    browsers: ['ChromeHeadlessCI'],

    customLaunchers: {
      ChromeHeadlessCI: {
        base: 'ChromeHeadless',
        flags: ['--no-sandbox', '--disable-gpu']
      }
    },

    // --- REPORTERS -------------------------------------------------------
    // 'junit' genera el archivo de salida XML exigido por la consigna
    // (integración con Karma JUnit Reporter).
    reporters: ['progress', 'kjhtml', 'junit'],

    junitReporter: {
      // Carpeta de salida del reporte JUnit
      outputDir: './test-results/junit',
      // Nombre del archivo generado tras correr las pruebas
      outputFile: 'test-results.xml',
      suite: 'fotomapa',
      useBrowserName: false,
      nameFormatter: undefined,
      classNameFormatter: undefined,
      properties: {}
    },

    port: 9876,
    colors: true,
    logLevel: config.LOG_INFO,
    autoWatch: true,
    singleRun: false
  };

  config.set(_config);
};

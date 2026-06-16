import { browser, element, by } from 'protractor';

/**
 * Prueba funcional (e2e) con Protractor.
 * Automatiza la verificación de que la app carga y muestra los elementos
 * principales de la página de inicio.
 */
describe('FotoMapa App', () => {
  beforeEach(() => {
    browser.get('/');
  });

  it('debería mostrar el título FotoMapa en la barra de navegación', () => {
    const title = element(by.css('ion-title'));
    expect(title.getText()).toContain('FotoMapa');
  });

  it('debería mostrar el botón para compartir texto', () => {
    const boton = element(by.cssContainingText('button', 'Compartir texto'));
    expect(boton.isPresent()).toBe(true);
  });

  it('debería mostrar el botón para simular una notificación', () => {
    const boton = element(by.cssContainingText('button', 'Simular notificación'));
    expect(boton.isPresent()).toBe(true);
  });
});

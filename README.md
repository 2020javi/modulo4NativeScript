# FotoMapa — Proyecto Módulo 4

Aplicación **Ionic 3 + Angular + Cordova** que demuestra el uso de capacidades
nativas del dispositivo, integración con Firebase, compartido de contenido,
mapas de Google, gestión de estado con **Redux** y pruebas automáticas con
**Jasmine + Karma** (con reporte JUnit) y **Protractor** (e2e).

---

## ✅ Checklist de la consigna y dónde se cumple

| Requisito | Archivo(s) |
|-----------|-----------|
| Token de Firebase / integración con Google Firebase (claves propias) | [`src/providers/fcm/fcm.ts`](src/providers/fcm/fcm.ts), [`google-services.json`](google-services.json) |
| Toast que muestra las notificaciones entrantes | [`src/pages/home/home.ts`](src/pages/home/home.ts) → `presentNotificationToast()` |
| social-share de contenido **texto** | [`src/providers/sharing/sharing.ts`](src/providers/sharing/sharing.ts) → `shareText()`, usado en `home.ts` |
| social-share de contenido **imagen** | `sharing.ts` → `shareImage()`, usado en [`src/pages/camera/camera.ts`](src/pages/camera/camera.ts) |
| Plugin **camera** para tomar fotos | [`src/pages/camera/camera.ts`](src/pages/camera/camera.ts) → `tomarFoto()` |
| La imagen de la cámara se comparte por social-share | `camera.ts` → `compartirImagen()` |
| Plugin de **mapas de Google** (cuenta propia) | [`src/pages/map/map.ts`](src/pages/map/map.ts), keys en [`config.xml`](config.xml) |
| **Marker** en el mapa | `map.ts` → `addMarker()` |
| Suite Jasmine que prueba un **reducer de Redux** | [`src/store/reducers/photos.reducer.spec.ts`](src/store/reducers/photos.reducer.spec.ts) |
| Integración **Karma JUnit Reporter** + archivo de salida | [`test-config/karma.conf.js`](test-config/karma.conf.js) → `junitReporter` |

---

## 🔑 Dónde poner TUS claves (placeholders a reemplazar)

> El proyecto se entrega con placeholders. **Reemplazalos por tus propias
> claves** de Google/Firebase para que funcione en un dispositivo real.

1. **Firebase (notificaciones push)**
   - Descargá tu `google-services.json` desde la consola de Firebase
     (*Configuración del proyecto → Tus apps → Android*) y reemplazá el
     archivo [`google-services.json`](google-services.json) de la raíz.
   - El `package_name` debe coincidir con el `id` del widget en
     [`config.xml`](config.xml): `io.proyecto.fotomapa`.
   - El **token** del dispositivo se muestra en la pantalla de Inicio: copialo
     y pegalo en *Cloud Messaging → Enviar mensaje de prueba* para enviarte
     una notificación.

2. **Google Maps**
   - Reemplazá `TU_API_KEY_DE_GOOGLE_MAPS_ANDROID` /
     `TU_API_KEY_DE_GOOGLE_MAPS_IOS` en [`config.xml`](config.xml) y en
     [`package.json`](package.json) por tu API key (habilitá *Maps SDK for
     Android/iOS* en Google Cloud Console).

---

## 🚀 Instalación y ejecución

```bash
# 1. Instalar dependencias
npm install

# 2. Probar en el navegador (los plugins nativos no funcionan acá, pero
#    sirve para ver la UI; usá el botón "Simular notificación" para el Toast)
ionic serve

# 3. Compilar y correr en Android (dispositivo/emulador con los plugins)
ionic cordova platform add android
ionic cordova run android
```

---

## 🧪 Pruebas automáticas

### Pruebas unitarias (Jasmine + Karma) y reporte JUnit

```bash
# Corre la suite una sola vez y genera el reporte JUnit
npm run test-ci
```

- El reducer de Redux se prueba en
  [`src/store/reducers/photos.reducer.spec.ts`](src/store/reducers/photos.reducer.spec.ts).
- Tras ejecutar, el **Karma JUnit Reporter** genera el archivo de salida en:

  ```
  test-results/junit/test-results.xml
  ```

  La existencia de ese XML es la verificación de que el reporter quedó
  correctamente integrado (configuración en
  [`test-config/karma.conf.js`](test-config/karma.conf.js)).

### Pruebas funcionales (Protractor / e2e)

```bash
# En una terminal:
ionic serve

# En otra terminal:
npm run e2e
```

Specs en [`e2e/app.e2e-spec.ts`](e2e/app.e2e-spec.ts).

---

## 🗂️ Estructura del estado (Redux)

```
store/
├── actions/photos.actions.ts     # ADD_PHOTO, REMOVE_PHOTO, UPDATE_CAPTION, CLEAR_PHOTOS
├── reducers/photos.reducer.ts     # reducer puro (probado por Jasmine)
├── reducers/photos.reducer.spec.ts
├── models/photo.model.ts
└── app.state.ts                   # rootReducer (combineReducers) + estado inicial
```

El store se crea en [`src/app/app.module.ts`](src/app/app.module.ts) con
`createStore(rootReducer)` y se conecta a Angular vía `@angular-redux/store`.
La página de cámara despacha acciones (`addPhoto`, `removePhoto`) y lee la
galería con el selector `@select(['photos', 'items'])`.

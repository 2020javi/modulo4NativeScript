import { Component, ElementRef, ViewChild } from '@angular/core';
import { NavController, Platform } from 'ionic-angular';
import {
  GoogleMaps,
  GoogleMap,
  GoogleMapsEvent,
  GoogleMapOptions,
  Marker
} from '@ionic-native/google-maps';

@Component({
  selector: 'page-map',
  templateUrl: 'map.html'
})
export class MapPage {
  @ViewChild('map') mapElement: ElementRef;

  map: GoogleMap;

  constructor(
    public navCtrl: NavController,
    public platform: Platform,
    private googleMaps: GoogleMaps
  ) {}

  ionViewDidLoad() {
    this.platform.ready().then(() => {
      this.loadMap();
    });
  }

  /**
   * Inicializa el mapa de Google (plugin cordova-plugin-googlemaps,
   * configurado con la API key propia en config.xml) y agrega un MARKER.
   */
  loadMap() {
    // Coordenadas de ejemplo (Obelisco, Buenos Aires).
    const ubicacion = { lat: -34.6037, lng: -58.3816 };

    const mapOptions: GoogleMapOptions = {
      camera: {
        target: ubicacion,
        zoom: 15,
        tilt: 30
      }
    };

    this.map = this.googleMaps.create(this.mapElement.nativeElement, mapOptions);

    this.map.one(GoogleMapsEvent.MAP_READY).then(() => {
      // Agregamos un marker en la ubicación
      this.map
        .addMarker({
          title: 'FotoMapa',
          icon: 'red',
          animation: 'DROP',
          position: ubicacion
        })
        .then((marker: Marker) => {
          marker.showInfoWindow();
          marker.on(GoogleMapsEvent.MARKER_CLICK).subscribe(() => {
            console.log('[Map] Marker clickeado');
          });
        });
    });
  }
}

import { Component } from '@angular/core';
import { NavController, ToastController, Platform, LoadingController } from 'ionic-angular';

import { FcmProvider } from '../../providers/fcm/fcm';
import { SharingProvider } from '../../providers/sharing/sharing';
import { CameraPage } from '../camera/camera';
import { MapPage } from '../map/map';

@Component({
  selector: 'page-home',
  templateUrl: 'home.html'
})
export class HomePage {
  /** Token FCM del dispositivo. Es la "key" que se ve en la app y que se
   *  pega en la consola de Firebase para enviarle una notificación. */
  fcmToken: string = '(obteniendo token...)';

  constructor(
    public navCtrl: NavController,
    public toastCtrl: ToastController,
    public platform: Platform,
    public loadingCtrl: LoadingController,
    private fcm: FcmProvider,
    private sharing: SharingProvider
  ) {}

  ionViewDidLoad() {
    this.platform.ready().then(() => {
      this.initPushNotifications();
    });
  }

  /**
   * Inicializa Firebase Cloud Messaging:
   *  1) obtiene el token del dispositivo y lo muestra en pantalla,
   *  2) se suscribe a las notificaciones entrantes y muestra un TOAST.
   */
  private initPushNotifications() {
    // 1) Token del dispositivo
    this.fcm
      .getToken()
      .then(token => {
        this.fcmToken = token || 'Token no disponible (probá en dispositivo real)';
      })
      .catch(err => {
        console.error('[Home] Error al obtener token FCM', err);
        this.fcmToken = 'Error al obtener token';
      });

    // 2) Notificaciones entrantes -> Toast
    this.fcm.listenToNotifications().subscribe((data: any) => {
      const titulo = (data && (data.title || data.aps && data.aps.alert)) || 'Notificación';
      const cuerpo = (data && (data.body || data.text)) || 'Recibiste una notificación push';
      this.presentNotificationToast(`${titulo}: ${cuerpo}`);
    });
  }

  /**
   * Muestra un Toast con el contenido de la notificación entrante.
   */
  presentNotificationToast(message: string) {
    const toast = this.toastCtrl.create({
      message,
      duration: 4000,
      position: 'top',
      showCloseButton: true,
      closeButtonText: 'OK',
      cssClass: 'toast-notificacion'
    });
    toast.present();
  }

  /**
   * Permite simular una notificación para demostrar el Toast sin depender
   * de un envío real desde la consola de Firebase (útil en el navegador).
   */
  simularNotificacion() {
    this.presentNotificationToast('FotoMapa: ¡Tenés una nueva notificación de prueba!');
  }

  /** Comparte texto plano mediante el plugin social-share. */
  compartirTexto() {
    this.sharing
      .shareText('¡Estoy usando FotoMapa para el Módulo 4! 📸🗺️', 'FotoMapa')
      .catch(err => console.error('[Home] Error al compartir texto', err));
  }

  irACamara() {
    this.navCtrl.push(CameraPage);
  }

  irAMapa() {
    this.navCtrl.push(MapPage);
  }
}

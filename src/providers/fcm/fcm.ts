import { Injectable } from '@angular/core';
import { Firebase } from '@ionic-native/firebase';
import { Platform } from 'ionic-angular';
import { Observable } from 'rxjs/Observable';

/**
 * Provider que encapsula la integración con Firebase Cloud Messaging (FCM).
 *
 * - Obtiene el TOKEN del dispositivo (es la "key" propia que se ve en la app
 *   y que se usa para enviar notificaciones de prueba desde la consola de
 *   Firebase a un dispositivo concreto).
 * - Pide permisos en iOS.
 * - Expone un Observable con las notificaciones entrantes para que la página
 *   pueda mostrarlas en un Toast.
 *
 * Requiere: cordova-plugin-firebase + google-services.json con TUS claves.
 */
@Injectable()
export class FcmProvider {
  constructor(private firebase: Firebase, private platform: Platform) {}

  /**
   * Inicializa FCM: pide permisos, obtiene el token y lo devuelve.
   * En la consola de Firebase (Cloud Messaging > Enviar mensaje de prueba)
   * se pega este token para dirigir la notificación a este dispositivo.
   */
  async getToken(): Promise<string> {
    let token: string;

    if (this.platform.is('android')) {
      token = await this.firebase.getToken();
    }

    if (this.platform.is('ios')) {
      token = await this.firebase.getToken();
      await this.firebase.grantPermission();
    }

    console.log('[FCM] Token del dispositivo:', token);
    return token;
  }

  /**
   * Stream de notificaciones recibidas (en primer plano o al abrir la app).
   * La página Home se suscribe a esto y dispara un Toast por cada mensaje.
   */
  listenToNotifications(): Observable<any> {
    return this.firebase.onNotificationOpen();
  }
}

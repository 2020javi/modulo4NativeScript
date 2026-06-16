import { Injectable } from '@angular/core';
import { SocialSharing } from '@ionic-native/social-sharing';

/**
 * Provider que encapsula el plugin social-share
 * (cordova-plugin-x-socialsharing).
 *
 * Ofrece dos modos de compartir que pide la consigna:
 *  - shareText():  compartir contenido de tipo TEXTO.
 *  - shareImage(): compartir contenido de tipo IMAGEN (la foto de la cámara).
 */
@Injectable()
export class SharingProvider {
  constructor(private socialSharing: SocialSharing) {}

  /**
   * Comparte contenido de tipo TEXTO mediante la hoja de compartir nativa.
   */
  shareText(message: string, subject: string = 'FotoMapa'): Promise<any> {
    // share(message, subject, file, url)
    return this.socialSharing.share(message, subject, null, null);
  }

  /**
   * Comparte contenido de tipo IMAGEN.
   * @param image  Data URL (base64) o ruta del archivo de la foto.
   * @param message Texto opcional que acompaña a la imagen.
   */
  shareImage(image: string, message: string = ''): Promise<any> {
    // El plugin acepta tanto un base64 (data:image/...) como una ruta file://
    return this.socialSharing.share(message, 'FotoMapa', image, null);
  }

  /**
   * Comparte directamente por una red específica (ej: WhatsApp) si está
   * disponible en el dispositivo. Útil para demostrar el share dirigido.
   */
  shareViaWhatsApp(message: string, image?: string): Promise<any> {
    return this.socialSharing.shareViaWhatsApp(message, image || null, null);
  }
}

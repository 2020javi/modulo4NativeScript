import { Component } from '@angular/core';
import { NavController, ToastController } from 'ionic-angular';
import { Camera, CameraOptions } from '@ionic-native/camera';
import { NgRedux, select } from '@angular-redux/store';
import { Observable } from 'rxjs/Observable';

import { SharingProvider } from '../../providers/sharing/sharing';
import { AppState } from '../../store/app.state';
import { addPhoto, removePhoto } from '../../store/actions/photos.actions';
import { Photo } from '../../store/models/photo.model';

@Component({
  selector: 'page-camera',
  templateUrl: 'camera.html'
})
export class CameraPage {
  /** Lista de fotos tomada del store de Redux. */
  @select(['photos', 'items']) photos$: Observable<Photo[]>;

  /** Data URL de la última foto tomada (para previsualizar y compartir). */
  ultimaFoto: string = null;

  constructor(
    public navCtrl: NavController,
    public toastCtrl: ToastController,
    private camera: Camera,
    private sharing: SharingProvider,
    private ngRedux: NgRedux<AppState>
  ) {}

  /**
   * Usa el plugin 'camera' para tomar una fotografía con la cámara del
   * dispositivo. La imagen resultante (base64) se guarda en el store de
   * Redux despachando la acción addPhoto.
   */
  tomarFoto() {
    const options: CameraOptions = {
      quality: 70,
      destinationType: this.camera.DestinationType.DATA_URL,
      encodingType: this.camera.EncodingType.JPEG,
      mediaType: this.camera.MediaType.PICTURE,
      sourceType: this.camera.PictureSourceType.CAMERA,
      correctOrientation: true
    };

    this.camera.getPicture(options).then(
      (imageData: string) => {
        const dataUrl = 'data:image/jpeg;base64,' + imageData;
        this.ultimaFoto = dataUrl;

        const photo: Photo = {
          id: Date.now().toString(),
          data: dataUrl,
          caption: 'Foto tomada con la cámara',
          createdAt: Date.now()
        };

        // Despachamos la acción de Redux -> el reducer agrega la foto al estado
        this.ngRedux.dispatch(addPhoto(photo));
        this.presentToast('Foto guardada en el store de Redux');
      },
      err => {
        console.error('[Camera] Error al tomar la foto', err);
        this.presentToast('No se pudo tomar la foto');
      }
    );
  }

  /**
   * Comparte la imagen de la cámara mediante el plugin social-share.
   * Demuestra el requisito de "compartir contenido de tipo imagen" y
   * "la imagen de la cámara que puede compartirse por social-share".
   */
  compartirImagen(photo?: Photo) {
    const imagen = photo ? photo.data : this.ultimaFoto;
    if (!imagen) {
      this.presentToast('Primero tomá una foto');
      return;
    }
    const mensaje = (photo && photo.caption) || 'Mirá esta foto que tomé con FotoMapa 📸';
    this.sharing
      .shareImage(imagen, mensaje)
      .catch(err => console.error('[Camera] Error al compartir imagen', err));
  }

  /** Elimina una foto del store (acción removePhoto del reducer). */
  eliminarFoto(photo: Photo) {
    this.ngRedux.dispatch(removePhoto(photo.id));
    if (this.ultimaFoto === photo.data) {
      this.ultimaFoto = null;
    }
  }

  private presentToast(message: string) {
    this.toastCtrl
      .create({ message, duration: 2000, position: 'bottom' })
      .present();
  }
}

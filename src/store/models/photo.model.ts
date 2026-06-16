/**
 * Modelo de una foto tomada con la cámara del dispositivo.
 * Se almacena en el store de Redux y se muestra en el mapa y en la galería.
 */
export interface Photo {
  id: string;
  /** Imagen en formato Data URL (base64) devuelta por el plugin de cámara. */
  data: string;
  /** Texto/descripción que el usuario asocia a la foto. */
  caption: string;
  /** Momento de captura (epoch ms). */
  createdAt: number;
  /** Ubicación opcional donde se tomó la foto (para el marker del mapa). */
  location?: {
    lat: number;
    lng: number;
  };
}

import { Photo } from '../models/photo.model';
import {
  PhotosAction,
  ADD_PHOTO,
  REMOVE_PHOTO,
  UPDATE_CAPTION,
  CLEAR_PHOTOS
} from '../actions/photos.actions';

/**
 * Estado del feature "photos".
 */
export interface PhotosState {
  items: Photo[];
}

export const initialPhotosState: PhotosState = {
  items: []
};

/**
 * Reducer de Redux para las fotos.
 *
 * Es una función PURA: dado el mismo estado y la misma acción devuelve
 * siempre el mismo resultado y nunca muta el estado recibido. Esto es lo
 * que permite testearlo de forma sencilla y determinista con Jasmine
 * (ver photos.reducer.spec.ts).
 */
export function photosReducer(
  state: PhotosState = initialPhotosState,
  action: PhotosAction
): PhotosState {
  switch (action.type) {
    case ADD_PHOTO:
      return {
        ...state,
        items: [...state.items, action.payload]
      };

    case REMOVE_PHOTO:
      return {
        ...state,
        items: state.items.filter(photo => photo.id !== action.payload.id)
      };

    case UPDATE_CAPTION:
      return {
        ...state,
        items: state.items.map(photo =>
          photo.id === action.payload.id
            ? { ...photo, caption: action.payload.caption }
            : photo
        )
      };

    case CLEAR_PHOTOS:
      return {
        ...state,
        items: []
      };

    default:
      return state;
  }
}

import { Photo } from '../models/photo.model';

/**
 * Tipos de acciones del feature "photos".
 * Se exponen como constantes para poder reutilizarlas tanto en el
 * reducer como en los tests de Jasmine sin riesgo de typos.
 */
export const ADD_PHOTO = '[Photos] Add Photo';
export const REMOVE_PHOTO = '[Photos] Remove Photo';
export const UPDATE_CAPTION = '[Photos] Update Caption';
export const CLEAR_PHOTOS = '[Photos] Clear Photos';

export interface AddPhotoAction {
  type: typeof ADD_PHOTO;
  payload: Photo;
}

export interface RemovePhotoAction {
  type: typeof REMOVE_PHOTO;
  payload: { id: string };
}

export interface UpdateCaptionAction {
  type: typeof UPDATE_CAPTION;
  payload: { id: string; caption: string };
}

export interface ClearPhotosAction {
  type: typeof CLEAR_PHOTOS;
}

export type PhotosAction =
  | AddPhotoAction
  | RemovePhotoAction
  | UpdateCaptionAction
  | ClearPhotosAction;

// --- Action creators ---------------------------------------------------

export const addPhoto = (photo: Photo): AddPhotoAction => ({
  type: ADD_PHOTO,
  payload: photo
});

export const removePhoto = (id: string): RemovePhotoAction => ({
  type: REMOVE_PHOTO,
  payload: { id }
});

export const updateCaption = (id: string, caption: string): UpdateCaptionAction => ({
  type: UPDATE_CAPTION,
  payload: { id, caption }
});

export const clearPhotos = (): ClearPhotosAction => ({
  type: CLEAR_PHOTOS
});

import { combineReducers } from 'redux';
import { photosReducer, PhotosState, initialPhotosState } from './reducers/photos.reducer';

/**
 * Forma del estado global de la aplicación.
 * Cada slice del estado es manejado por su propio reducer.
 */
export interface AppState {
  photos: PhotosState;
}

export const INITIAL_STATE: AppState = {
  photos: initialPhotosState
};

/**
 * Root reducer: combina todos los reducers de la app.
 * Se inyecta en el store de Redux desde app.module.ts.
 */
export const rootReducer = combineReducers<AppState>({
  photos: photosReducer
});

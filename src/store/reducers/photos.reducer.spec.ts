import { photosReducer, initialPhotosState, PhotosState } from './photos.reducer';
import {
  addPhoto,
  removePhoto,
  updateCaption,
  clearPhotos,
  PhotosAction
} from '../actions/photos.actions';
import { Photo } from '../models/photo.model';

/**
 * Suite de tests de Jasmine para el reducer de Redux "photos".
 *
 * Cubre el contrato de un reducer:
 *  - devuelve el estado inicial cuando no reconoce la acción,
 *  - aplica cada acción correctamente,
 *  - NO muta el estado anterior (inmutabilidad).
 */
describe('photosReducer (Redux)', () => {
  const fakePhoto = (id: string, caption = 'foto'): Photo => ({
    id,
    data: 'data:image/jpeg;base64,/9j/FAKE',
    caption,
    createdAt: 1700000000000,
    location: { lat: -34.6037, lng: -58.3816 }
  });

  it('debería devolver el estado inicial ante una acción desconocida', () => {
    const action = { type: 'ACCION_INEXISTENTE' } as any as PhotosAction;
    const state = photosReducer(undefined, action);
    expect(state).toEqual(initialPhotosState);
    expect(state.items.length).toBe(0);
  });

  it('ADD_PHOTO debería agregar una foto al estado', () => {
    const photo = fakePhoto('1');
    const state = photosReducer(initialPhotosState, addPhoto(photo));

    expect(state.items.length).toBe(1);
    expect(state.items[0]).toEqual(photo);
  });

  it('ADD_PHOTO no debería mutar el estado anterior (inmutabilidad)', () => {
    const prevState: PhotosState = { items: [] };
    photosReducer(prevState, addPhoto(fakePhoto('1')));

    // El estado original debe permanecer intacto.
    expect(prevState.items.length).toBe(0);
  });

  it('REMOVE_PHOTO debería eliminar la foto cuyo id coincide', () => {
    const start: PhotosState = { items: [fakePhoto('1'), fakePhoto('2')] };
    const state = photosReducer(start, removePhoto('1'));

    expect(state.items.length).toBe(1);
    expect(state.items[0].id).toBe('2');
  });

  it('REMOVE_PHOTO no debería cambiar el estado si el id no existe', () => {
    const start: PhotosState = { items: [fakePhoto('1')] };
    const state = photosReducer(start, removePhoto('999'));

    expect(state.items.length).toBe(1);
  });

  it('UPDATE_CAPTION debería actualizar el caption de la foto indicada', () => {
    const start: PhotosState = { items: [fakePhoto('1', 'viejo')] };
    const state = photosReducer(start, updateCaption('1', 'nuevo caption'));

    expect(state.items[0].caption).toBe('nuevo caption');
  });

  it('UPDATE_CAPTION no debería tocar las demás fotos', () => {
    const start: PhotosState = {
      items: [fakePhoto('1', 'a'), fakePhoto('2', 'b')]
    };
    const state = photosReducer(start, updateCaption('1', 'cambiado'));

    expect(state.items[1].caption).toBe('b');
  });

  it('CLEAR_PHOTOS debería vaciar la lista de fotos', () => {
    const start: PhotosState = { items: [fakePhoto('1'), fakePhoto('2')] };
    const state = photosReducer(start, clearPhotos());

    expect(state.items.length).toBe(0);
  });
});

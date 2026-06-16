import { BrowserModule } from '@angular/platform-browser';
import { ErrorHandler, NgModule } from '@angular/core';
import { IonicApp, IonicErrorHandler, IonicModule } from 'ionic-angular';
import { SplashScreen } from '@ionic-native/splash-screen';
import { StatusBar } from '@ionic-native/status-bar';

import { NgReduxModule, NgRedux } from '@angular-redux/store';
import { createStore } from 'redux';

import { MyApp } from './app.component';
import { HomePage } from '../pages/home/home';
import { CameraPage } from '../pages/camera/camera';
import { MapPage } from '../pages/map/map';

import { Camera } from '@ionic-native/camera';
import { SocialSharing } from '@ionic-native/social-sharing';
import { Firebase } from '@ionic-native/firebase';

import { FcmProvider } from '../providers/fcm/fcm';
import { SharingProvider } from '../providers/sharing/sharing';

import { AppState, rootReducer, INITIAL_STATE } from '../store/app.state';

@NgModule({
  declarations: [
    MyApp,
    HomePage,
    CameraPage,
    MapPage
  ],
  imports: [
    BrowserModule,
    NgReduxModule,
    IonicModule.forRoot(MyApp)
  ],
  bootstrap: [IonicApp],
  entryComponents: [
    MyApp,
    HomePage,
    CameraPage,
    MapPage
  ],
  providers: [
    StatusBar,
    SplashScreen,
    Camera,
    SocialSharing,
    Firebase,
    FcmProvider,
    SharingProvider,
    { provide: ErrorHandler, useClass: IonicErrorHandler }
  ]
})
export class AppModule {
  /**
   * Se configura el store de Redux en el arranque del módulo.
   * NgRedux conecta el rootReducer (que incluye photosReducer) con Angular.
   */
  constructor(ngRedux: NgRedux<AppState>) {
    const store = createStore(rootReducer, INITIAL_STATE);
    ngRedux.provideStore(store);
  }
}

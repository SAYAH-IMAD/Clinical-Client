import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { provideAuth0 } from '@auth0/auth0-angular';

// const isClientSide = typeof window !== 'undefined' && typeof document !== 'undefined';
 
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideAuth0({
      domain: "dev-pyqd3z2vbxtn0kty.us.auth0.com",
      clientId: "FaJDAjkcepcUKMuSDv7VID5zSwSa5ybO",
      authorizationParams: {
        redirect_uri: window.location.origin,
      },
    }),
  ],
};

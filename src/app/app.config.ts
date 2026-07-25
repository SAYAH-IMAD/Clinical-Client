import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAuth0 } from '@auth0/auth0-angular';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideAuth0({
      domain: 'dev-pyqd3z2vbxtn0kty.us.auth0.com',
      clientId: 'FaJDAjkcepcUKMuSDv7VID5zSwSa5ybO',
      authorizationParams: {
        redirect_uri: window.location.origin + '/dashboard',
        scope: 'openid profile email',
      },
    }),
  ],
};

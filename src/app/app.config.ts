import { ApplicationConfig, importProvidersFrom, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withViewTransitions } from '@angular/router';

import { routes } from './app.routes';
import { HttpClient, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withViewTransitions({
        skipInitialTransition: true, // La primer vista al momento de cargar, no se animará
        onViewTransitionCreated( transitionInfo ) { // Nos muestra información general de la transición
          console.log({ transitionInfo }); 
        }
      }),
    ),
    // Aqui van los imports tradicionales de los módulos
    /*
    importProvidersFrom(
      HttpClient
    ),
    */
   provideHttpClient(withInterceptorsFromDi()) // Nueva forma de hacerlo
  ]
};

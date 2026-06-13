import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withViewTransitions } from '@angular/router';

import { routes } from './app.routes';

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
    )
  ]
};

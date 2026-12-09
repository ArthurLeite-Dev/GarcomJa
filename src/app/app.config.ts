import { ApplicationConfig, LOCALE_ID, provideZoneChangeDetection } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import localePt from '@angular/common/locales/pt';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { routes } from './app.routes';
import { environment } from '../environments/environment';
import { apiSimuladaInterceptor } from './services/api-simulada.interceptor';

registerLocaleData(localePt);

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    // No GitHub Pages não há JSON-Server: lá a API simulada responde no lugar dele.
    provideHttpClient(withInterceptors(environment.apiSimulada ? [apiSimuladaInterceptor] : [])),
    { provide: LOCALE_ID, useValue: 'pt-BR' }
  ]
};

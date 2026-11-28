/*
 * CONFIGURAÇÃO GERAL DO APP   |   Responsável: INTEGRANTE A
 * Liga as rotas, o HttpClient (usado pelos Services) e o idioma português do Brasil
 * (para datas e moeda aparecerem como "28/11/2026" e "R$ 220,00").
 */
import { ApplicationConfig, LOCALE_ID, provideZoneChangeDetection } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import localePt from '@angular/common/locales/pt';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes';

registerLocaleData(localePt);

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(),
    { provide: LOCALE_ID, useValue: 'pt-BR' }
  ]
};

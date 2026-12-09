/*
 * Ambiente do GitHub Pages (npm run build:pages): lá não existe JSON-Server,
 * então liga a API simulada no navegador (services/api-simulada.interceptor.ts).
 */
export const environment = {
  apiSimulada: true
};

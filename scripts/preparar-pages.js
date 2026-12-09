// Roda depois do "ng build --configuration pages" (npm run build:pages).
// - 404.html: cópia do index.html. O GitHub Pages mostra o 404.html quando alguém abre
//   ou recarrega um endereço como /GarcomJa/oportunidades, e aí o Angular assume a rota.
// - .nojekyll: avisa o GitHub Pages para publicar os arquivos como estão, sem o Jekyll.
const fs = require('fs');

fs.copyFileSync('docs/index.html', 'docs/404.html');
fs.writeFileSync('docs/.nojekyll', '');
console.log('docs/ pronta para o GitHub Pages (404.html e .nojekyll criados)');

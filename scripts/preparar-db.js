const fs = require('fs');

const resetar = process.argv.includes('--reset');

if (resetar || !fs.existsSync('db.json')) {
  fs.copyFileSync('db.seed.json', 'db.json');
  console.log('db.json criado a partir do db.seed.json');
} else {
  console.log('db.json já existe (use "npm run api:reset" para voltar aos dados iniciais)');
}

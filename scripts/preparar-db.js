/*
 * Cria o db.json a partir do db.seed.json.
 *
 * Por quê? O JSON-Server REGRAVA o db.json toda vez que alguém cadastra, edita ou exclui
 * algo durante os testes. Se o db.json fosse versionado no Git, cada teste geraria
 * "mudanças" e conflitos. Então:
 *   - db.seed.json  -> dados iniciais, vão para o GitHub (ninguém altera sem avisar)
 *   - db.json       -> cópia de trabalho de cada pessoa, NÃO vai para o GitHub (.gitignore)
 *
 *   npm run api         -> cria o db.json se ele ainda não existir e liga a API
 *   npm run api:reset   -> volta o db.json para os dados iniciais
 */
const fs = require('fs');

const resetar = process.argv.includes('--reset');

if (resetar || !fs.existsSync('db.json')) {
  fs.copyFileSync('db.seed.json', 'db.json');
  console.log('db.json criado a partir do db.seed.json');
} else {
  console.log('db.json já existe (use "npm run api:reset" para voltar aos dados iniciais)');
}

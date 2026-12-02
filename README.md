# GarçomJá

> "O Uber dos garçons temporários."

Aplicação web que conecta **estabelecimentos** (restaurantes, bares e lanchonetes) a **garçons freelancers**, para preencher vagas temporárias em eventos, fins de semana, feriados e dias de maior movimento.

Projeto da disciplina de Angular, **3ª etapa**: primeira versão da aplicação.

## Integrantes

- **Arthur da Silva Leite** 
- **Gabriel Luis Barbosa** 
- **Matheus Bach Preis Ferreira**
- **Pedro Fernandez Costa Borges** 


## Tecnologias

- **Angular** (componentes, rotas, Services, data-binding)
- **Bootstrap 5** e Bootstrap Icons (estilo)
- **JSON-Server** (API REST com os dados)

## Como rodar

Precisa de Node.js instalado. Na pasta do projeto:

```bash
npm install
npm run api     # terminal 1: liga a API em http://localhost:3000
npm start       # terminal 2: liga o app em http://localhost:4200
```

## Estrutura do projeto

```
db.seed.json            dados iniciais da API (versionado)
db.json                 cópia de trabalho de cada pessoa (NÃO vai para o GitHub)
docs/                   passo a passo e divisão de tarefas
relatorio/              relatório e prints das telas
src/app/
├── app.routes.ts       mapa de endereços (rotas)
├── app.config.ts       configuração geral
├── models/             a "ficha" de cada tipo de dado
├── services/           quem conversa com a API
├── components/         peças reaproveitadas (menu lateral)
└── pages/              uma pasta por tela
```



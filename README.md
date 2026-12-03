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

- **Angular 20** (componentes standalone, rotas, Services, data-binding e diretivas como `*ngIf`, `*ngFor`, `[ngClass]` e `[(ngModel)]`)
- **Bootstrap 5** e **Bootstrap Icons** (estilo)
- **JSON-Server** (API REST com os dados)

## Como rodar

Precisa de Node.js instalado. Na pasta do projeto (a que tem o `package.json`):

```bash
npm install
npm run api     # terminal 1: liga a API em http://localhost:3000
npm start       # terminal 2: liga o app em http://localhost:4200
```

Deixe os dois terminais abertos e acesse `http://localhost:4200`.

Para voltar os dados da API ao estado inicial:

```bash
npm run api:reset
```

## Contas para testar

Todas as contas de exemplo usam a senha `12345678`.

| Perfil | E-mail |
|---|---|
| Estabelecimento | `ze@bardoze.com` |
| Garçom freelancer | `lucas@email.com` |

Também é possível criar contas novas pela tela de cadastro.

## Telas

| Tela | Rota | Perfil |
|---|---|---|
| Login | `/login` | Público |
| Cadastro | `/cadastro` | Público |
| Início | `/inicio` | Estabelecimento e garçom |
| Minhas vagas | `/minhas-vagas` | Estabelecimento |
| Oportunidades | `/oportunidades` | Garçom |
| Detalhe da oportunidade | `/oportunidades/:id` | Garçom |

O **menu lateral** aparece em todas as telas depois do login e muda conforme o perfil.

## Funcionalidades

**Estabelecimento**
- Painel de início com vagas abertas, candidaturas pendentes e próximas vagas.
- Gerenciamento completo de vagas: criar, listar, visualizar, editar e excluir, com filtro por todas, abertas ou encerradas.

**Garçom freelancer**
- Listagem de oportunidades com busca por texto, data e remuneração mínima.
- Detalhes da vaga e do estabelecimento.
- Candidatura à vaga ("Tenho interesse"), sem permitir candidatura duplicada.

**Para todos**
- Login e cadastro de conta, com validações e e-mail único.
- Páginas protegidas conforme o tipo de usuário.

## Estrutura do projeto

```
db.seed.json            dados iniciais da API (versionado)
db.json                 cópia de trabalho criada a partir do db.seed.json (NÃO vai para o GitHub)
scripts/                script que cria o db.json
src/app/
├── app.routes.ts       mapa de endereços (rotas)
├── app.config.ts       configuração geral
├── models/             a "ficha" de cada tipo de dado
├── services/           quem conversa com a API
├── components/         peças reaproveitadas (menu lateral e painel da marca)
└── pages/              uma pasta por tela
```

### Dados (JSON-Server)

A API trabalha com cinco coleções: `usuarios`, `estabelecimentos`, `garcons`, `vagas` e `candidaturas`. Cada uma tem seu model em `models/` e seu service em `services/`.

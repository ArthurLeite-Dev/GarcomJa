# Registro do Integrante A

Diário das tarefas do Integrante A (base e acesso). Cada tarefa tem: ramo, arquivos alterados, o que foi feito, como testar e os commits. Este registro também serve de base para a lista de funcionalidades do relatório final (as telas Login e Cadastro).

Recursos usados: só os permitidos no documento de divisão de tarefas (Angular, Bootstrap 5, Bootstrap Icons e JSON-Server).

---

## Tarefas A2 e A3 · Login e Cadastro

- **Ramo:** `feature/login-cadastro`
- **Telas:** `/login` e `/cadastro` (abertas para quem ainda não entrou)
- **Status:** pronta para Pull Request (falta conferir no navegador, tabela abaixo)

### Arquivos alterados

| Arquivo | O que mudou |
|---|---|
| `src/app/components/painel-marca/` (3 arquivos, **novo**) | Lado vermelho do protótipo (marca, slogan e três destaques), reaproveitado no Login e no Cadastro |
| `src/app/pages/login/` (3 arquivos) | Visual de duas colunas, botão Entrar desabilitado com campos vazios, ícones e `role="alert"` na mensagem de erro |
| `src/app/pages/cadastro/` (3 arquivos) | Tela completa: escolha do tipo de conta, formulário, validações e gravação de usuário e perfil |
| `src/styles.css` | Bloco novo no **final** (`.tela-auth`, `.tela-auth-form`, `.form-caixa`). Nada do que o B fez foi mexido |
| `src/app/app.component.html` e `.css` | Classe `sem-moldura`: sem espaçamento em volta quando não há ninguém logado, para o Login e o Cadastro ocuparem a tela toda |

O **menu lateral não foi alterado**: o B já entregou a versão com círculo de iniciais, nome e tipo de conta (registro em `registro-layout-geral.md`), o que cumpre a tarefa A4. Nenhum Service nem modelo foi alterado.

### Funcionalidades implementadas

**Login**

1. Formulário com **e-mail** e **senha**.
2. Botão **Entrar** desabilitado enquanto um dos campos estiver vazio ou o login estiver em andamento.
3. Confere o usuário e a senha na API (coleção `usuarios`).
4. **Mensagens de erro:** "E-mail ou senha incorretos." e aviso de API desligada (pedindo `npm run api`).
5. Login certo leva para `/inicio`, com o menu e as telas do perfil (estabelecimento ou garçom).
6. Botão **Criar uma conta** leva para `/cadastro`.
7. Painel da marca com slogan e destaques, como no protótipo.

**Cadastro**

1. **Escolha do tipo de conta** em dois cartões: Sou estabelecimento ou Sou garçom freelancer.
2. Campos que mudam conforme o tipo: nome do estabelecimento (ou nome completo), nome do responsável (só estabelecimento), e-mail, telefone, senha e confirmação de senha.
3. **Validações**, com mensagem clara para cada uma: nome obrigatório, responsável obrigatório (estabelecimento), e-mail em formato válido, telefone obrigatório, senha com no mínimo 8 caracteres, confirmação igual à senha e aceite dos Termos de Uso.
4. **E-mail repetido é recusado** ("Já existe uma conta com este e-mail.").
5. Grava o **usuário** (`usuarios`) e depois o **perfil** (`estabelecimentos` ou `garcons`), ligados pelo `usuarioId`. O e-mail é gravado em minúsculas, como o login procura.
6. Mensagem de sucesso e volta automática para `/login`.
7. Link **Já tem uma conta? Entrar** leva para `/login`.
8. Aviso de API desligada quando o JSON-Server não está rodando.

**Telas (as duas):** duas colunas no computador; no celular o painel vermelho vira uma faixa curta no topo.

### Limitações conhecidas

- A senha é comparada no front-end e fica em texto puro no `db.json`. Serve para o trabalho; num sistema real isso seria feito por um servidor, com senha criptografada.
- Se o usuário for gravado e a gravação do perfil falhar, a conta fica incompleta.
- Não implementados (**não entram no relatório**): "Lembrar de mim", "Esqueci minha senha" e os links dos Termos de Uso e da Política de Privacidade.
- Um dos destaques do painel ("Aceite ou recuse candidatos em um clique") descreve uma função que chega na próxima etapa (tela de Candidaturas).

### Como testar

1. `npm run api` e `npm start`.
2. Abrir `http://localhost:4200` (sem ninguém logado).

| Teste | Resultado esperado |
|---|---|
| Abrir `/login` | Duas colunas, sem menu lateral; painel vermelho à esquerda |
| Campos vazios | Botão Entrar desabilitado |
| `ze@bardoze.com` com senha errada | "E-mail ou senha incorretos." |
| `ze@bardoze.com` / `12345678` | Abre `/inicio` com o menu do estabelecimento |
| `lucas@email.com` / `12345678` | Abre `/inicio` com o menu do garçom |
| Desligar o `npm run api` e tentar entrar | Aviso de API desligada |
| Clicar em Criar uma conta | Abre `/cadastro` |
| Cadastro: nome vazio, e-mail sem `@`, senha com 7 caracteres, confirmação diferente, termos desmarcados | Uma mensagem para cada caso |
| Cadastro com e-mail já existente (`ze@bardoze.com`) | "Já existe uma conta com este e-mail." |
| Cadastrar um **estabelecimento** novo | Mensagem de sucesso, vai para o login; no `db.json` aparece um registro em `usuarios` e um em `estabelecimentos` |
| Cadastrar um **garçom** novo | Idem, com registro em `usuarios` e em `garcons` |
| Entrar com a conta recém-criada | Funciona (Minhas vagas vazia, ou Oportunidades) |
| Diminuir a janela para largura de celular | Painel vira faixa curta; formulário logo abaixo, sem rolagem lateral |

### Commits

```
feat: login com visual do protótipo e painel da marca
feat: tela de cadastro com validações
docs: registro das tarefas A2 e A3
```

### Texto do Pull Request

> **A2 e A3 · Login e Cadastro**
>
> Deixa o Login com o visual do protótipo e implementa o Cadastro completo (tipo de conta, validações, e-mail único, gravação de usuário e perfil).
>
> Arquivos: `components/painel-marca/` (novo), `pages/login/`, `pages/cadastro/`, `app.component.html` e `.css` (classe `sem-moldura`) e um bloco novo no final do `styles.css`. O menu lateral não foi alterado.
>
> Como testar: seguir a tabela de testes em `relatorio/registro-integrante-a.md`.

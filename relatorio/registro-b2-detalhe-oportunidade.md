# Registro do Integrante B · Tarefa B2

Continuação do registro da Tarefa B1 (`relatorio/registro-integrante-b.md`, no ramo `feature/oportunidades`). Este arquivo fica separado porque o ramo da B2 sai da `main`, que ainda não tem o registro da B1. Se os dois ramos mexessem no mesmo arquivo, o merge daria conflito. Na Tarefa B3 os dois registros viram a base do relatório.

Recursos usados: só os permitidos no documento de divisão de tarefas (Angular, Bootstrap 5, Bootstrap Icons e JSON-Server).

---

## Tarefa B2 · Detalhes da oportunidade

- **Ramo:** `feature/detalhe-oportunidade`
- **Tela:** `/oportunidades/:id` (só para garçom logado)
- **Status:** pronta para Pull Request

### Arquivos alterados

| Arquivo | O que mudou |
|---|---|
| `src/app/pages/detalhe-oportunidade/detalhe-oportunidade.component.ts` | `CandidaturaService` no constructor, `candidatar()`, conferência de candidatura ao abrir, avisos de erro |
| `src/app/pages/detalhe-oportunidade/detalhe-oportunidade.component.html` | Layout completo da vaga, botão Tenho interesse e cartão do estabelecimento (selo "Em construção" e caixa tracejada removidos) |
| `src/app/pages/detalhe-oportunidade/detalhe-oportunidade.component.css` | Visual seguindo o protótipo |

O `candidatura.service.ts` e o `vaga.service.ts` **não precisaram de mudança**: `buscarPorId`, `buscarPorVagaEGarcom` e `criar` já existiam. Nenhum arquivo de outro integrante foi alterado.

### Funcionalidades implementadas

1. Mostra **todas as informações da vaga**: título, selo de status, data (com o dia da semana), horário, local, quantidade de profissionais, remuneração e descrição.
2. Cartão **Sobre o estabelecimento**: círculo com as iniciais, nome, avaliação (estrela), bairro e cidade, telefone.
3. Link **Voltar para oportunidades**.
4. Botão **Tenho interesse**, que registra a candidatura com status **Pendente** no `db.json` e mostra "Interesse registrado! O estabelecimento vai analisar."
5. **Não duplica:** antes de gravar, confere se o garçom já se candidatou àquela vaga. Um segundo clique, ou um clique duplo rápido, não cria outra candidatura.
6. **Ao abrir a página**, a mesma conferência é feita. Quem já se candidatou vê o botão desabilitado ("Interesse registrado") e a mensagem "Você já se candidatou a esta vaga.", mesmo depois de recarregar.
7. **Vaga encerrada** (aberta pelo endereço): o botão fica desabilitado, com o aviso "Esta vaga foi encerrada e não recebe mais candidaturas."
8. **Vaga inexistente** (ex.: `/oportunidades/999`): aviso "Vaga não encontrada".
9. **API desligada:** aviso pedindo para rodar `npm run api`.
10. Tela responsiva: duas colunas no computador e uma no celular.

Do protótipo ficaram de fora, de propósito: "Salvar para depois" (o documento diz que não existirá nesta etapa), "Requisitos" e "Vagas preenchidas" (a vaga não tem esses dados no `db.seed.json`).

### Bug encontrado e corrigido durante os testes

Dois cliques muito rápidos em **Tenho interesse** criavam **duas** candidaturas: o segundo clique chegava antes de o botão ficar desabilitado na tela. A variável `enviando` agora bloqueia o método `candidatar()` enquanto o primeiro envio não termina. Depois da correção, três cliques seguidos gravaram uma candidatura só.

### Como testar

1. `npm run api` e `npm start` (de preferência com `npm run api:reset` antes, para voltar aos dados iniciais).
2. Entrar como garçom: `lucas@email.com` / `12345678`.
3. Em Oportunidades, clicar em **Ver detalhes**.

| Teste | Resultado esperado (dados do `db.seed.json`) |
|---|---|
| Abrir `/oportunidades/3` (Reforço para sexta) | Todos os dados da vaga e do Bar do Zé; botão **Tenho interesse** ativo |
| Clicar em Tenho interesse | Mensagem verde; botão vira "Interesse registrado" e fica desabilitado; 1 candidatura Pendente nova em `candidaturas` |
| Clicar várias vezes seguidas | Continua 1 candidatura só |
| Recarregar a página | Botão continua desabilitado, com "Você já se candidatou a esta vaga." |
| Abrir `/oportunidades/6` (Lucas já se candidatou no seed) | Botão desabilitado desde o início |
| Abrir `/oportunidades/5` (Encerrada) | Botão desabilitado e aviso de vaga encerrada |
| Abrir `/oportunidades/999` | Aviso "Vaga não encontrada" |
| Desligar o `npm run api` e recarregar | Aviso de API desligada |
| Voltar para oportunidades | Volta para a listagem |

Todos os testes acima foram feitos e passaram (Angular 19, JSON-Server 0.17.4, modo `strictTemplates`).

### Commits

```
feat: detalhes da oportunidade com candidatura sem duplicar
docs: registro da tarefa B2 (detalhe da oportunidade)
```

### Texto do Pull Request

> **B2 · Detalhes da oportunidade**
>
> Mostra todas as informações da vaga e do estabelecimento e adiciona o botão **Tenho interesse**, que cria a candidatura Pendente sem duplicar (confere antes de gravar e bloqueia clique duplo). Ao abrir uma vaga em que o garçom já se candidatou, o botão já vem desabilitado. Vaga encerrada, vaga inexistente e API desligada mostram avisos.
>
> Arquivos: só `pages/detalhe-oportunidade/` e este registro. Nenhum Service foi alterado.
>
> Como testar: entrar com `lucas@email.com` e seguir a tabela de testes em `relatorio/registro-b2-detalhe-oportunidade.md`.

---

## Ajustes de design (revisão com a skill de UI/UX)

- **Ramo:** o mesmo, `feature/detalhe-oportunidade`
- **Arquivos:** `detalhe-oportunidade.component.html` e `.css` (o `.ts` não mudou)

| Antes | Depois |
|---|---|
| Tela em branco enquanto a vaga carregava | Indicador "Carregando a vaga..." |
| Data, Horário, Local e Profissionais em 4 caixas estreitas; o endereço quebrava em 4 linhas | Data, Horário e Profissionais lado a lado; Local numa linha inteira embaixo |
| Coluna da direita rolava junto com a descrição | No computador, a coluna com o botão **Tenho interesse** acompanha a rolagem |
| Botão "Tenho interesse" sem sinal de envio | Botão maior, com indicador girando durante o envio |
| Mensagem de resposta sem aviso para leitores de tela | Mensagem dentro de `role="status"`, com ícone de sucesso ou erro |
| Ícones lidos por leitores de tela | Ícones com `aria-hidden="true"`; "Avaliação" e "Telefone" com texto só para leitores de tela |
| Avisos de erro sem papel de alerta | `role="alert"` nos avisos de vaga inexistente e API desligada |

Testado de novo: abrir a vaga 4, clicar duas vezes em **Tenho interesse** (1 candidatura gravada), botão desabilitado continua vermelho, sem rolagem lateral no computador e no celular.

### Commit

```
style: detalhes da oportunidade com carregamento, layout das informações e acessibilidade
```

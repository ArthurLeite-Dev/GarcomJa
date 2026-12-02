# Registro do Integrante B

Diário das tarefas do Integrante B (lado do garçom e relatório). Cada tarefa tem: ramo, arquivos alterados, o que foi feito, como testar e os commits. Este registro também serve de base para a lista de funcionalidades do relatório final (Tarefa B3).

Recursos usados: só os permitidos no documento de divisão de tarefas (Angular, Bootstrap 5, Bootstrap Icons e JSON-Server).

---

## Tarefa B1 · Listagem de oportunidades

- **Ramo:** `feature/oportunidades`
- **Tela:** `/oportunidades` (só para garçom logado)
- **Status:** pronta para Pull Request

### Arquivos alterados

| Arquivo | O que mudou |
|---|---|
| `src/app/pages/oportunidades/oportunidades.component.ts` | Filtros, `filtrar()`, `limparFiltros()`, estado de carregamento e aviso de API desligada |
| `src/app/pages/oportunidades/oportunidades.component.html` | Barra de filtros, contador, cartões das vagas e mensagem de lista vazia (selo "Em construção" removido) |
| `src/app/pages/oportunidades/oportunidades.component.css` | Visual dos filtros e dos cartões, seguindo o protótipo |

O `vaga.service.ts` **não precisou de mudança**: os métodos `listarDisponiveis` e `pesquisar` já atendiam a tela. Nenhum arquivo de outro integrante foi alterado.

### Funcionalidades implementadas

1. Ao abrir a tela, lista as vagas **Aberta** e **Urgente** (as encerradas não aparecem).
2. Cada vaga aparece em um **cartão** com: título, estabelecimento e bairro, selo de status, data (com o dia da semana), horário, local, remuneração e quantidade de profissionais.
3. **Barra de filtros** com três campos, que funcionam sozinhos ou combinados:
   - **Buscar:** texto livre que procura no título, no local (que inclui o bairro) e na descrição da vaga;
   - **Data:** data exata da vaga;
   - **Remuneração mínima:** mostra só vagas que pagam esse valor ou mais.
4. Botão **Filtrar** (o Enter em qualquer campo também filtra).
5. **Contador** "N oportunidades encontradas", que acompanha o resultado (com singular para 1).
6. **Lista vazia:** mensagem amigável e botão **Limpar filtros**.
7. **Limpar filtros** também aparece ao lado do contador quando há filtro aplicado.
8. **API desligada:** aviso vermelho pedindo para rodar `npm run api`.
9. Botão **Ver detalhes** em cada cartão abre `/oportunidades/:id` da vaga certa.
10. Tela responsiva: 3 cartões por linha no computador, 2 no tablet e 1 no celular.

### Limitação conhecida

A busca por texto usa o `q` do JSON-Server, que procura só nos campos da própria vaga. Por isso o **nome do estabelecimento** não entra na busca (ex.: "Cantina" não encontra nada), mas o bairro entra, porque faz parte do local da vaga. O texto de exemplo do campo diz "Cargo, local ou bairro" para deixar isso claro.

### Como testar

1. `npm run api` e `npm start`.
2. Entrar como garçom: `lucas@email.com` / `12345678`.
3. Menu **Oportunidades**.

| Teste | Resultado esperado (dados do `db.seed.json`) |
|---|---|
| Abrir a tela | 7 oportunidades (a vaga 5, Encerrada, não aparece) |
| Buscar `savassi` | 4 oportunidades |
| Data `12/12/2026` | 1 (Garçom para casamento) |
| Remuneração mínima `200` | 2 (Equipe de Réveillon e Garçom para casamento) |
| `savassi` + mínimo `150` | 3 |
| `savassi` + `31/12/2026` + mínimo `150` | 1 (Equipe de Réveillon) |
| Buscar `xyzabc` | 0, mensagem de lista vazia e botão Limpar filtros |
| Limpar filtros | volta para 7 |
| Ver detalhes em "Garçom para casamento" | abre `/oportunidades/6` |
| Desligar o `npm run api` e recarregar | aviso de API desligada |

Todos os testes acima foram feitos e passaram (Angular 19, JSON-Server 0.17.4, modo `strictTemplates`).

### Commits

```
feat: listagem de oportunidades em cartões com filtros e contador
docs: registro da tarefa B1 (oportunidades)
```

### Texto do Pull Request

> **B1 · Listagem de oportunidades**
>
> Troca a lista simples por cartões e adiciona a barra de filtros (texto, data e remuneração mínima), o contador, a mensagem de lista vazia com "Limpar filtros" e o aviso de API desligada.
>
> Arquivos: só `pages/oportunidades/` e este registro. `vaga.service.ts` não foi alterado.
>
> Como testar: entrar com `lucas@email.com`, abrir Oportunidades e seguir a tabela de testes em `relatorio/registro-integrante-b.md`.
>
> Observação para o A: o projeto precisa do JSON-Server **0.17.x**. A versão 1.x removeu `_expand`, `q` e `status_ne`, que o `vaga.service.ts` usa.

---

## Ajustes de design (revisão com a skill de UI/UX)

- **Ramo:** o mesmo, `feature/oportunidades`
- **Arquivos:** `oportunidades.component.html` e `.css` (o `.ts` não mudou)

| Antes | Depois |
|---|---|
| Enquanto buscava, a tela mostrava "0 oportunidades" por um instante | "Buscando oportunidades..." e indicador girando; o botão Filtrar mostra o indicador também |
| Filtros espremidos em telas médias (o campo de remuneração ficava estreito) | Filtros só ficam numa linha a partir de 1200px; antes disso quebram em duas linhas |
| Contador mudava sem aviso para leitores de tela | Contador dentro de `role="status"` e `aria-live="polite"` |
| Vários botões "Ver detalhes" iguais para leitores de tela | Cada um diz qual vaga abre (`aria-label="Ver detalhes: Garçom fim de semana"`) |
| Ícones lidos por leitores de tela; dados sem rótulo | Ícones com `aria-hidden="true"`; "Data", "Horário", "Local" e "Remuneração" como texto só para leitores de tela |
| Cartão só reagia ao mouse | Cartão também destaca quando o foco do teclado está nele (`:focus-within`), e não se mexe para quem pede menos movimento |
| Formulário sem papel de busca | `role="search"` e campo de texto `type="search"` |

Testado de novo: 7 vagas ao abrir, `savassi` + mínimo 150 = 3, `xyzabc` = lista vazia, limpar volta para 7, anel de foco no botão Filtrar pelo teclado, sem rolagem lateral no computador e no celular.

### Commit

```
style: listagem de oportunidades com carregamento, filtros responsivos e acessibilidade
```

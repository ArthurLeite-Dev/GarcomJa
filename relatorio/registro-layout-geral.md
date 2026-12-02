# Registro · Ajustes do layout geral (menu e moldura)

- **Ramo:** `feature/layout-geral` (sai da `main`)
- **Feito por:** Integrante B, a pedido do grupo, revisando o design com a skill de UI/UX
- **Atenção:** estes arquivos são do **Integrante A** (menu, moldura e estilos globais). Avise o grupo antes de abrir o Pull Request, para o A não editar os mesmos arquivos ao mesmo tempo.

Recursos usados: só os permitidos no documento de divisão de tarefas (Angular, Bootstrap 5 e Bootstrap Icons).

## Arquivos alterados

| Arquivo | O que mudou |
|---|---|
| `src/styles.css` | Novos tokens de cor, cinza secundário mais legível, links e foco na cor da marca, correção do botão desabilitado, menos animação para quem pede |
| `src/app/app.component.css` | Mais respiro na área do conteúdo |
| `src/app/components/menu-lateral/menu-lateral.component.html` | Marca, rótulo da área, links com `aria-current`, rodapé com o usuário logado |
| `src/app/components/menu-lateral/menu-lateral.component.ts` | Getter `iniciais` para o círculo do usuário |
| `src/app/components/menu-lateral/menu-lateral.component.css` | Visual novo e versão compacta para celular |

## O que foi encontrado e corrigido

| Problema | Diretriz | Correção |
|---|---|---|
| Botão vermelho (`btn-gj`) desabilitado ficava **branco com texto escuro**, parecendo outro botão | Estado desabilitado deve parecer o mesmo botão, só mais apagado | Variáveis `--bs-btn-disabled-*` no `styles.css`: continua vermelho, com 50% de opacidade |
| Botões da marca **sem anel de foco** ao navegar pelo teclado | Foco do teclado sempre visível | `--bs-btn-focus-shadow-rgb` na cor da marca; campos com foco vermelho em vez do azul do Bootstrap |
| `.text-muted` do Bootstrap com contraste **4,4:1** no fundo cinza (abaixo do mínimo de 4,5:1) | Texto com contraste mínimo de 4,5:1 | Cinza secundário `#5b5f6b`: contraste **5,9:1** |
| No celular, o menu ocupava **~280px no topo** de toda tela, empurrando o conteúdo | Navegação compacta no celular | Barra de ~110px, presa no topo ao rolar: marca, botão Sair só com ícone (com `aria-label`) e links lado a lado |
| No computador, o menu **rolava junto** com a página e o botão Sair sumia | Navegação sempre ao alcance | Menu fixo (`position: sticky`) com a altura da tela |
| Leitores de tela não sabiam qual link era a página atual | Indicar a página atual | `ariaCurrentWhenActive="page"` nos links |
| Ícones lidos em voz alta como texto sem sentido | Ícone decorativo escondido de leitores de tela | `aria-hidden="true"` nos ícones |
| Animações sem respeitar quem pede menos movimento | Respeitar `prefers-reduced-motion` | Regra global no `styles.css` |
| Links em azul padrão do Bootstrap | Consistência com a marca | `--bs-link-color-rgb` em vermelho |

Novo no rodapé do menu (sugestão da tarefa A4): **círculo com as iniciais**, nome e tipo de conta ("Garçom freelancer" ou "Estabelecimento").

Não entrou: a barra de topo do protótipo (busca e sininho), porque não funcionaria de verdade nesta etapa.

## Como testar

1. Entrar com `lucas@email.com` / `12345678`: o menu mostra "Área do garçom", LA, "Garçom freelancer" e o link Oportunidades.
2. Entrar com `ze@bardoze.com` / `12345678`: "Área do estabelecimento", BZ e o link Minhas vagas.
3. Rolar uma página longa: o menu continua no lugar.
4. Diminuir a janela para largura de celular: o menu vira a barra compacta no topo e continua visível ao rolar.
5. Navegar com a tecla Tab: os botões e links mostram o anel de foco vermelho.

Testado com Angular 19 em modo `strictTemplates`, no computador (1366px) e no celular (375px), sem rolagem lateral.

## Commit

```
style: menu lateral e estilos globais com foco, contraste e versão para celular
```

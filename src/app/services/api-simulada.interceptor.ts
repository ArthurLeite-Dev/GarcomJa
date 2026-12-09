/*
 * API SIMULADA (só no site do GitHub Pages)
 *
 * O GitHub Pages só hospeda arquivos estáticos: lá não existe o JSON-Server.
 * Este interceptor do HttpClient responde no lugar dele, imitando o JSON-Server 0.17:
 *   - os dados iniciais vêm do db.seed.json (copiado para o site no build);
 *   - as mudanças (cadastro, vagas, candidaturas) ficam no localStorage do navegador;
 *   - entende os mesmos parâmetros que os Services usam: filtros por campo, _ne, _gte,
 *     _lte, _like, q, _expand, _embed, _sort e _order.
 *
 * Só é ligado quando environment.apiSimulada é true (build "pages", veja app.config.ts).
 * Com "npm run api" + "npm start", o app continua usando o JSON-Server de verdade.
 * Os Services e as telas não mudam nada.
 *
 * Para voltar aos dados iniciais no site: no console do navegador,
 *   localStorage.removeItem('garcomja_api_simulada')  e recarregue a página.
 */
import {
  HttpErrorResponse,
  HttpEvent,
  HttpInterceptorFn,
  HttpRequest,
  HttpResponse
} from '@angular/common/http';
import { Observable, delay, from, mergeMap, of, throwError } from 'rxjs';
import { API_URL } from './api.config';

type Registro = Record<string, unknown>;
type Banco = Record<string, Registro[]>;

const CHAVE = 'garcomja_api_simulada';
let bancoCarregado: Promise<Banco> | null = null;

/** Lê o banco do localStorage ou, na primeira visita, do db.seed.json. */
function carregarBanco(): Promise<Banco> {
  if (!bancoCarregado) {
    bancoCarregado = (async () => {
      try {
        const salvo = localStorage.getItem(CHAVE);
        if (salvo) {
          return JSON.parse(salvo) as Banco;
        }
      } catch {
        // localStorage indisponível: segue só com a memória.
      }
      const resposta = await fetch('db.seed.json');
      const banco = (await resposta.json()) as Banco;
      salvar(banco);
      return banco;
    })();
    // Se falhar (sem internet, por exemplo), tenta de novo na próxima requisição.
    bancoCarregado.catch(() => (bancoCarregado = null));
  }
  return bancoCarregado;
}

function salvar(banco: Banco) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(banco));
  } catch {
    // Sem localStorage os dados valem até recarregar a página.
  }
}

/** "garcons" -> "garcon", "vagas" -> "vaga" (mesma regra do JSON-Server para estes nomes). */
const singular = (colecao: string) => colecao.replace(/s$/, '');

const mesmoValor = (a: unknown, b: unknown) => String(a) === String(b);

/** Busca de texto do parâmetro q: procura em todos os textos do registro. */
function contemTexto(valor: unknown, texto: string): boolean {
  if (typeof valor === 'string') {
    return valor.toLowerCase().includes(texto);
  }
  if (valor && typeof valor === 'object') {
    return Object.values(valor).some((v) => contemTexto(v, texto));
  }
  return false;
}

function filtrar(lista: Registro[], params: URLSearchParams): Registro[] {
  let resultado = lista;
  const chaves = [...new Set(params.keys())];

  for (const chave of chaves) {
    const valores = params.getAll(chave);
    if (chave === 'q') {
      const texto = valores[0].toLowerCase();
      resultado = resultado.filter((item) => contemTexto(item, texto));
      continue;
    }
    if (chave.startsWith('_')) {
      continue;
    }
    const operador = chave.match(/^(.+)_(gte|lte|ne|like)$/);
    if (operador) {
      const [, campo, tipo] = operador;
      resultado = resultado.filter((item) => {
        const atual = item[campo];
        switch (tipo) {
          case 'gte': return Number(atual) >= Number(valores[0]);
          case 'lte': return Number(atual) <= Number(valores[0]);
          case 'ne': return valores.every((v) => !mesmoValor(atual, v));
          default: return valores.some((v) => new RegExp(v, 'i').test(String(atual)));
        }
      });
    } else {
      resultado = resultado.filter((item) => valores.some((v) => mesmoValor(item[chave], v)));
    }
  }

  const ordenarPor = params.get('_sort');
  if (ordenarPor) {
    const sinal = params.get('_order') === 'desc' ? -1 : 1;
    resultado = [...resultado].sort((a, b) => {
      const x = a[ordenarPor] as string | number;
      const y = b[ordenarPor] as string | number;
      return x > y ? sinal : x < y ? -sinal : 0;
    });
  }
  return resultado;
}

/** _expand=estabelecimento junta o "pai"; _embed=candidaturas junta os "filhos". */
function relacionar(banco: Banco, colecao: string, item: Registro, params: URLSearchParams): Registro {
  const copia: Registro = { ...item };
  for (const pai of params.getAll('_expand')) {
    copia[pai] = (banco[pai + 's'] ?? []).find((p) => mesmoValor(p['id'], item[pai + 'Id']));
  }
  for (const filhos of params.getAll('_embed')) {
    copia[filhos] = (banco[filhos] ?? []).filter((f) => mesmoValor(f[singular(colecao) + 'Id'], item['id']));
  }
  return copia;
}

/** Como o JSON-Server: ao excluir, apaga também quem apontava para o registro (ex.: candidaturas da vaga). */
function excluirDependentes(banco: Banco, colecao: string, id: unknown) {
  const chave = singular(colecao) + 'Id';
  for (const outra of Object.keys(banco)) {
    const removidos = banco[outra].filter((r) => mesmoValor(r[chave], id));
    if (removidos.length > 0) {
      banco[outra] = banco[outra].filter((r) => !mesmoValor(r[chave], id));
      removidos.forEach((r) => excluirDependentes(banco, outra, r['id']));
    }
  }
}

function responder(banco: Banco, req: HttpRequest<unknown>): Observable<HttpEvent<unknown>> {
  const endereco = new URL(req.urlWithParams);
  const [colecao, idTexto] = endereco.pathname.split('/').filter((parte) => parte !== '');
  const params = endereco.searchParams;
  const lista = banco[colecao];

  const ok = (body: unknown, status = 200) => of(new HttpResponse({ status, body, url: req.url }));
  const naoEncontrado = () =>
    throwError(() => new HttpErrorResponse({ status: 404, statusText: 'Not Found', url: req.url, error: {} }));

  if (!lista) {
    return naoEncontrado();
  }
  const posicao = idTexto === undefined ? -1 : lista.findIndex((r) => mesmoValor(r['id'], idTexto));

  switch (req.method) {
    case 'GET':
      if (idTexto === undefined) {
        return ok(filtrar(lista, params).map((r) => relacionar(banco, colecao, r, params)));
      }
      return posicao < 0 ? naoEncontrado() : ok(relacionar(banco, colecao, lista[posicao], params));

    case 'POST': {
      const novo: Registro = { ...(req.body as Registro) };
      if (novo['id'] === undefined || novo['id'] === null) {
        novo['id'] = lista.reduce((maior, r) => Math.max(maior, Number(r['id']) || 0), 0) + 1;
      }
      lista.push(novo);
      salvar(banco);
      return ok(novo, 201);
    }

    case 'PUT':
    case 'PATCH': {
      if (posicao < 0) {
        return naoEncontrado();
      }
      const corpo = req.body as Registro;
      const atualizado: Registro = req.method === 'PUT'
        ? { ...corpo, id: lista[posicao]['id'] }
        : { ...lista[posicao], ...corpo, id: lista[posicao]['id'] };
      lista[posicao] = atualizado;
      salvar(banco);
      return ok(atualizado);
    }

    case 'DELETE': {
      if (posicao < 0) {
        return naoEncontrado();
      }
      const [removido] = lista.splice(posicao, 1);
      excluirDependentes(banco, colecao, removido['id']);
      salvar(banco);
      return ok({});
    }

    default:
      return naoEncontrado();
  }
}

export const apiSimuladaInterceptor: HttpInterceptorFn = (req, next) => {
  if (!req.url.startsWith(API_URL)) {
    return next(req);
  }
  // O pequeno atraso imita a rede, para os indicadores de "carregando" aparecerem.
  return from(carregarBanco()).pipe(
    mergeMap((banco) => responder(banco, req)),
    delay(150)
  );
};

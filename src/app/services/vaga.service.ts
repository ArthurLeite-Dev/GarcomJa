/*
 * SERVICE: Vaga
 * Conversa com a coleção "vagas" da API.
 *
 * Arquivo compartilhado entre dois integrantes (cada um mexe só nos SEUS métodos):
 *   - INTEGRANTE C: listarPorEstabelecimento, criar, atualizar, excluir
 *   - INTEGRANTE B: listarDisponiveis, buscarPorId, pesquisar
 */
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_URL } from './api.config';
import { Vaga, FiltroVaga } from '../models/vaga';

@Injectable({ providedIn: 'root' })
export class VagaService {
  private url = `${API_URL}/vagas`;

  constructor(private http: HttpClient) {}

  // ───────── Métodos do INTEGRANTE B (lado do garçom) ─────────

  /** Todas as vagas que ainda não foram encerradas (Aberta e Urgente). */
  listarDisponiveis() {
    return this.http.get<Vaga[]>(`${this.url}?status_ne=Encerrada&_expand=estabelecimento`);
  }

  /** Uma vaga pelo id, já com os dados do estabelecimento. */
  buscarPorId(id: number) {
    return this.http.get<Vaga>(`${this.url}/${id}?_expand=estabelecimento`);
  }

  /**
   * Pesquisa de vagas disponíveis.
   *   q                -> busca de texto em todos os campos da vaga (título, local, descrição...)
   *   remuneracao_gte  -> remuneração maior ou igual ao valor
   *   data             -> data exata
   */
  pesquisar(filtro: FiltroVaga) {
    const partes: string[] = ['status_ne=Encerrada', '_expand=estabelecimento'];
    if (filtro.texto) {
      partes.push(`q=${encodeURIComponent(filtro.texto)}`);
    }
    if (filtro.remuneracaoMinima) {
      partes.push(`remuneracao_gte=${filtro.remuneracaoMinima}`);
    }
    if (filtro.data) {
      partes.push(`data=${filtro.data}`);
    }
    return this.http.get<Vaga[]>(`${this.url}?${partes.join('&')}`);
  }

  // ───────── Métodos do INTEGRANTE C (lado do estabelecimento) ─────────

  /** Todas as vagas publicadas por um estabelecimento (inclusive as encerradas). */
  listarPorEstabelecimento(estabelecimentoId: number) {
    return this.http.get<Vaga[]>(
      `${this.url}?estabelecimentoId=${estabelecimentoId}&_expand=estabelecimento`
    );
  }

  criar(vaga: Vaga) {
    return this.http.post<Vaga>(this.url, this.semRelacionamentos(vaga));
  }

  atualizar(vaga: Vaga) {
    return this.http.put<Vaga>(`${this.url}/${vaga.id}`, this.semRelacionamentos(vaga));
  }

  excluir(id: number) {
    return this.http.delete<void>(`${this.url}/${id}`);
  }

  /**
   * Tira o objeto "estabelecimento" (que veio do _expand) antes de gravar.
   * Sem isso, o JSON-Server salvaria uma cópia do estabelecimento dentro da vaga.
   */
  private semRelacionamentos(vaga: Vaga) {
    const { estabelecimento, ...dados } = vaga;
    return dados;
  }
}

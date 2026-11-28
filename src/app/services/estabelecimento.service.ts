/*
 * SERVICE: Estabelecimento   |   Responsável: INTEGRANTE A
 * Conversa com a coleção "estabelecimentos" da API.
 */
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_URL } from './api.config';
import { Estabelecimento } from '../models/estabelecimento';

@Injectable({ providedIn: 'root' })
export class EstabelecimentoService {
  private url = `${API_URL}/estabelecimentos`;

  constructor(private http: HttpClient) {}

  listar() {
    return this.http.get<Estabelecimento[]>(this.url);
  }

  buscarPorId(id: number) {
    return this.http.get<Estabelecimento>(`${this.url}/${id}`);
  }

  /** Devolve o perfil do estabelecimento que pertence a um usuário de login. */
  buscarPorUsuarioId(usuarioId: number) {
    return this.http.get<Estabelecimento[]>(`${this.url}?usuarioId=${usuarioId}`);
  }

  criar(estabelecimento: Estabelecimento) {
    return this.http.post<Estabelecimento>(this.url, estabelecimento);
  }

  atualizar(estabelecimento: Estabelecimento) {
    return this.http.put<Estabelecimento>(`${this.url}/${estabelecimento.id}`, estabelecimento);
  }

  excluir(id: number) {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}

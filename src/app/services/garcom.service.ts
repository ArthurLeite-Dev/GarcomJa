/*
 * SERVICE: Garcom   |   Responsável: INTEGRANTE A
 * Conversa com a coleção "garcons" da API.
 */
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_URL } from './api.config';
import { Garcom } from '../models/garcom';

@Injectable({ providedIn: 'root' })
export class GarcomService {
  private url = `${API_URL}/garcons`;

  constructor(private http: HttpClient) {}

  listar() {
    return this.http.get<Garcom[]>(this.url);
  }

  buscarPorId(id: number) {
    return this.http.get<Garcom>(`${this.url}/${id}`);
  }

  /** Devolve o perfil do garçom que pertence a um usuário de login. */
  buscarPorUsuarioId(usuarioId: number) {
    return this.http.get<Garcom[]>(`${this.url}?usuarioId=${usuarioId}`);
  }

  criar(garcom: Garcom) {
    return this.http.post<Garcom>(this.url, garcom);
  }

  atualizar(garcom: Garcom) {
    return this.http.put<Garcom>(`${this.url}/${garcom.id}`, garcom);
  }

  excluir(id: number) {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}

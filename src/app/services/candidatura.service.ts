/*
 * SERVICE: Candidatura   |   Responsável: INTEGRANTE B
 * Conversa com a coleção "candidaturas" da API.
 */
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_URL } from './api.config';
import { Candidatura } from '../models/candidatura';

@Injectable({ providedIn: 'root' })
export class CandidaturaService {
  private url = `${API_URL}/candidaturas`;

  constructor(private http: HttpClient) {}

  listar() {
    return this.http.get<Candidatura[]>(this.url);
  }

  /** Candidaturas de uma vaga, já com os dados de cada garçom (campo "garcon"). */
  listarPorVaga(vagaId: number) {
    return this.http.get<Candidatura[]>(`${this.url}?vagaId=${vagaId}&_expand=garcon`);
  }

  /** Candidaturas de um garçom, já com os dados de cada vaga (campo "vaga"). */
  listarPorGarcom(garconId: number) {
    return this.http.get<Candidatura[]>(`${this.url}?garconId=${garconId}&_expand=vaga`);
  }

  /** Serve para descobrir se o garçom JÁ se candidatou a uma vaga (lista vazia = ainda não). */
  buscarPorVagaEGarcom(vagaId: number, garconId: number) {
    return this.http.get<Candidatura[]>(`${this.url}?vagaId=${vagaId}&garconId=${garconId}`);
  }

  criar(candidatura: Candidatura) {
    return this.http.post<Candidatura>(this.url, this.semRelacionamentos(candidatura));
  }

  atualizar(candidatura: Candidatura) {
    return this.http.put<Candidatura>(
      `${this.url}/${candidatura.id}`,
      this.semRelacionamentos(candidatura)
    );
  }

  excluir(id: number) {
    return this.http.delete<void>(`${this.url}/${id}`);
  }

  /** Tira os objetos "vaga" e "garcon" (vindos do _expand) antes de gravar. */
  private semRelacionamentos(candidatura: Candidatura) {
    const { vaga, garcon, ...dados } = candidatura;
    return dados;
  }
}

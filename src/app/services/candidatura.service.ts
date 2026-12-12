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

  listarPorVaga(vagaId: number) {
    return this.http.get<Candidatura[]>(`${this.url}?vagaId=${vagaId}&_expand=garcon`);
  }

  listarPorGarcom(garconId: number) {
    return this.http.get<Candidatura[]>(`${this.url}?garconId=${garconId}&_expand=vaga`);
  }

  /** Candidaturas pendentes de uma lista de vagas (ex.: ?vagaId=1&vagaId=2&status=Pendente). */
  listarPendentesPorVagas(vagaIds: number[]) {
    const filtroVagas = vagaIds.map((id) => `vagaId=${id}`).join('&');
    return this.http.get<Candidatura[]>(`${this.url}?${filtroVagas}&status=Pendente`);
  }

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

  private semRelacionamentos(candidatura: Candidatura) {
    const { vaga, garcon, ...dados } = candidatura;
    return dados;
  }
}

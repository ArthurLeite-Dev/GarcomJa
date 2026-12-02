import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_URL } from './api.config';
import { Vaga, FiltroVaga } from '../models/vaga';

@Injectable({ providedIn: 'root' })
export class VagaService {
  private url = `${API_URL}/vagas`;

  constructor(private http: HttpClient) {}

  listarDisponiveis() {
    return this.http.get<Vaga[]>(`${this.url}?status_ne=Encerrada&_expand=estabelecimento`);
  }

  buscarPorId(id: number) {
    return this.http.get<Vaga>(`${this.url}/${id}?_expand=estabelecimento`);
  }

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

  private semRelacionamentos(vaga: Vaga) {
    const { estabelecimento, ...dados } = vaga;
    return dados;
  }
}

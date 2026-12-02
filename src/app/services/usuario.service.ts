import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_URL } from './api.config';
import { Usuario } from '../models/usuario';

@Injectable({ providedIn: 'root' })
export class UsuarioService {
  private url = `${API_URL}/usuarios`;

  constructor(private http: HttpClient) {}

  listar() {
    return this.http.get<Usuario[]>(this.url);
  }

  buscarPorId(id: number) {
    return this.http.get<Usuario>(`${this.url}/${id}`);
  }

  buscarPorEmail(email: string) {
    return this.http.get<Usuario[]>(`${this.url}?email=${encodeURIComponent(email)}`);
  }

  criar(usuario: Usuario) {
    return this.http.post<Usuario>(this.url, usuario);
  }

  atualizar(usuario: Usuario) {
    return this.http.put<Usuario>(`${this.url}/${usuario.id}`, usuario);
  }

  excluir(id: number) {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}

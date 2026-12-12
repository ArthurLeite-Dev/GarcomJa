import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { UsuarioService } from './usuario.service';
import { EstabelecimentoService } from './estabelecimento.service';
import { GarcomService } from './garcom.service';
import { TipoUsuario, Usuario } from '../models/usuario';

export interface Sessao {
  usuarioId: number;
  nome: string;
  tipo: TipoUsuario;
  perfilId: number;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private chave = 'garcomja_sessao';
  private sessaoAtual: Sessao | null = null;

  constructor(
    private router: Router,
    private usuarioService: UsuarioService,
    private estabelecimentoService: EstabelecimentoService,
    private garcomService: GarcomService
  ) {
    const salva = sessionStorage.getItem(this.chave);
    this.sessaoAtual = salva ? JSON.parse(salva) : null;
  }

  login(email: string, senha: string, aoTerminar: (erro: string | null) => void) {
    const erroDeConexao = 'Não foi possível conectar à API. O JSON-Server está rodando (npm run api)?';

    this.usuarioService.buscarPorEmail(email.trim().toLowerCase()).subscribe({
      next: (usuarios) => {
        const usuario = usuarios[0];
        if (!usuario || usuario.senha !== senha) {
          aoTerminar('E-mail ou senha incorretos.');
          return;
        }
        this.buscarPerfilEIniciarSessao(usuario, aoTerminar);
      },
      error: () => aoTerminar(erroDeConexao)
    });
  }

  private buscarPerfilEIniciarSessao(usuario: Usuario, aoTerminar: (erro: string | null) => void) {
    const ehEstabelecimento = usuario.tipo === 'estabelecimento';
    const perfil = ehEstabelecimento ? 'estabelecimento' : 'garçom';
    const busca: Observable<{ id?: number }[]> = ehEstabelecimento
      ? this.estabelecimentoService.buscarPorUsuarioId(usuario.id!)
      : this.garcomService.buscarPorUsuarioId(usuario.id!);

    busca.subscribe({
      next: (lista: { id?: number }[]) => {
        // Sem perfil a conta não consegue usar as telas: não abre a sessão.
        if (lista.length === 0 || !lista[0].id) {
          aoTerminar(`Não encontramos o perfil de ${perfil} desta conta. Fale com o suporte.`);
          return;
        }
        this.guardarSessao(usuario, lista[0].id);
        aoTerminar(null);
      },
      error: () => aoTerminar(`Erro ao carregar o perfil do ${perfil}.`)
    });
  }

  private guardarSessao(usuario: Usuario, perfilId: number) {
    this.sessaoAtual = {
      usuarioId: usuario.id!,
      nome: usuario.nome,
      tipo: usuario.tipo,
      perfilId: perfilId
    };
    sessionStorage.setItem(this.chave, JSON.stringify(this.sessaoAtual));
  }

  sair() {
    this.sessaoAtual = null;
    sessionStorage.removeItem(this.chave);
  }

  sessao(): Sessao | null {
    return this.sessaoAtual;
  }

  estaLogado(): boolean {
    return this.sessaoAtual !== null;
  }

  ehEstabelecimento(): boolean {
    return this.sessaoAtual !== null && this.sessaoAtual.tipo === 'estabelecimento';
  }

  ehGarcom(): boolean {
    return this.sessaoAtual !== null && this.sessaoAtual.tipo === 'garcom';
  }

  protegerPagina(tipoPermitido?: TipoUsuario): boolean {
    if (this.sessaoAtual === null) {
      this.router.navigate(['/login']);
      return false;
    }
    if (tipoPermitido && this.sessaoAtual.tipo !== tipoPermitido) {
      this.router.navigate(['/inicio']);
      return false;
    }
    return true;
  }
}

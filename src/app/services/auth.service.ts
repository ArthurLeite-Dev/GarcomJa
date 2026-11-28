/*
 * SERVICE: Auth (login, sessão e proteção de páginas)   |   Responsável: INTEGRANTE A
 *
 * Como funciona (simples, para fins didáticos):
 *  1. Busca o usuário pelo e-mail na API e compara a senha.
 *  2. Busca o perfil dele (estabelecimento ou garçom) para saber o "perfilId".
 *  3. Guarda quem entrou no sessionStorage (um "bloquinho de anotações" do navegador
 *     que é apagado quando a aba fecha).
 *
 * Num sistema real a senha NÃO seria comparada no front-end nem ficaria em texto puro.
 */
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { UsuarioService } from './usuario.service';
import { EstabelecimentoService } from './estabelecimento.service';
import { GarcomService } from './garcom.service';
import { TipoUsuario, Usuario } from '../models/usuario';

/** O que guardamos sobre quem está logado. */
export interface Sessao {
  usuarioId: number;
  nome: string;
  tipo: TipoUsuario;
  perfilId: number; // id do estabelecimento (se tipo = estabelecimento) ou do garçom (se tipo = garcom)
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

  /**
   * Tenta entrar. Quando termina, chama "aoTerminar":
   *   - aoTerminar(null)            -> deu certo
   *   - aoTerminar('mensagem...')   -> deu errado, com o motivo
   */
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
    // O "!" depois de usuario.id diz ao TypeScript: "pode confiar, o id existe aqui".
    if (usuario.tipo === 'estabelecimento') {
      this.estabelecimentoService.buscarPorUsuarioId(usuario.id!).subscribe({
        next: (lista) => {
          this.guardarSessao(usuario, lista[0] ? lista[0].id! : 0);
          aoTerminar(null);
        },
        error: () => aoTerminar('Erro ao carregar o perfil do estabelecimento.')
      });
    } else {
      this.garcomService.buscarPorUsuarioId(usuario.id!).subscribe({
        next: (lista) => {
          this.guardarSessao(usuario, lista[0] ? lista[0].id! : 0);
          aoTerminar(null);
        },
        error: () => aoTerminar('Erro ao carregar o perfil do garçom.')
      });
    }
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

  /**
   * Usada no começo de cada página restrita:
   *   if (!this.auth.protegerPagina('garcom')) { return; }
   * Se não estiver logado, manda para o login; se for do tipo errado, manda para o início.
   */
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

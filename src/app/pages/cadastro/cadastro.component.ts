/*
 * ──────────────────────────────────────────────────────────────
 *  TELA 2: Cadastro
 *  RESPONSÁVEL: INTEGRANTE A
 *  STATUS: em construção (só o esqueleto).
 * ──────────────────────────────────────────────────────────────
 *  O QUE A FAZ AQUI:
 *   1. Escolha do tipo de conta: "Sou estabelecimento" ou "Sou garçom freelancer".
 *   2. Formulário (use [(ngModel)]): nome do estabelecimento (ou do garçom), nome do
 *      responsável, e-mail, telefone, senha e confirmação de senha.
 *   3. Validações: campos obrigatórios, senha com no mínimo 8 caracteres, confirmação
 *      igual à senha e e-mail ainda não cadastrado (UsuarioService.buscarPorEmail).
 *   4. Ao confirmar, gravar DOIS registros, nesta ordem:
 *        a) o usuário        -> UsuarioService.criar(...)
 *        b) o perfil         -> EstabelecimentoService.criar(...) ou GarcomService.criar(...)
 *           (usando o "id" do usuário recém-criado como usuarioId)
 *   5. Mostrar mensagem de sucesso e navegar para /login (this.router.navigate(['/login'])).
 *
 *  Services que A usa aqui: UsuarioService, EstabelecimentoService, GarcomService.
 * ──────────────────────────────────────────────────────────────
 */
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cadastro',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './cadastro.component.html',
  styleUrls: ['./cadastro.component.css']
})
export class CadastroComponent {}

/*
 * ──────────────────────────────────────────────────────────────
 *  TELA 1: Login
 *  RESPONSÁVEL: INTEGRANTE A
 *  STATUS: versão inicial FUNCIONANDO (para todo mundo conseguir testar a base).
 * ──────────────────────────────────────────────────────────────
 *  O QUE A FAZ A PARTIR DAQUI:
 *   - Deixar a tela com o visual do protótipo (lado vermelho com o slogan + formulário).
 *   - Validações: e-mail e senha obrigatórios, mensagem de erro clara.
 *   - (Opcional) "Lembrar de mim" e link "Esqueci minha senha" — só se for implementar de verdade;
 *     o que não funcionar não entra na lista de funcionalidades do relatório.
 * ──────────────────────────────────────────────────────────────
 */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email = '';
  senha = '';
  erro: string | null = null;
  carregando = false;

  constructor(private auth: AuthService, private router: Router) {}

  entrar() {
    this.erro = null;
    this.carregando = true;

    this.auth.login(this.email, this.senha, (erro) => {
      this.carregando = false;
      if (erro) {
        this.erro = erro;
        return;
      }
      this.router.navigate(['/inicio']);
    });
  }
}

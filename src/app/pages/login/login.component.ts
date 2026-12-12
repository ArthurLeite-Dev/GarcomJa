import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { PainelMarcaComponent } from '../../components/painel-marca/painel-marca.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, PainelMarcaComponent],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  email = '';
  senha = '';
  erro: string | null = null;
  carregando = false;

  constructor(private auth: AuthService, private router: Router) {}

  ngOnInit() {
    // Quem já está logado não precisa ver o login: vai direto para o início.
    if (this.auth.estaLogado()) {
      this.router.navigate(['/inicio']);
    }
  }

  entrar() {
    this.erro = null;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(this.email.trim())) {
      this.erro = 'Informe um e-mail válido (ex.: nome@exemplo.com).';
      return;
    }
    if (!this.senha) {
      this.erro = 'Informe a senha.';
      return;
    }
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

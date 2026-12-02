import { Component } from '@angular/core';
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

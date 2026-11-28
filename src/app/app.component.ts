/*
 * COMPONENTE PRINCIPAL ("casca" do app)   |   Responsável: INTEGRANTE A
 * Mostra o menu lateral (só quando há alguém logado) e a "moldura" <router-outlet>,
 * onde o Angular encaixa a tela do endereço atual.
 */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { MenuLateralComponent } from './components/menu-lateral/menu-lateral.component';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, MenuLateralComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  // "public" para o HTML conseguir usar o auth (ex.: auth.estaLogado()).
  constructor(public auth: AuthService) {}
}

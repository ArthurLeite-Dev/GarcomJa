/*
 * COMPONENTE: Menu lateral (barra de navegação com routerLink)   |   Responsável: INTEGRANTE A
 * Reaproveitado em todas as telas. Os links mudam conforme o tipo de usuário logado.
 * Mostra também quem está logado (círculo com as iniciais, nome e tipo de conta).
 */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-menu-lateral',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './menu-lateral.component.html',
  styleUrls: ['./menu-lateral.component.css']
})
export class MenuLateralComponent {
  constructor(public auth: AuthService, private router: Router) {}

  /** Iniciais de quem está logado ("Lucas Andrade" -> "LA", "Bar do Zé" -> "BZ"). */
  get iniciais(): string {
    const nome = this.auth.sessao()?.nome ?? '';
    const ignorar = ['de', 'da', 'do', 'das', 'dos', 'e'];
    const palavras = nome.split(' ').filter((p) => p !== '' && !ignorar.includes(p.toLowerCase()));
    return palavras.slice(0, 2).map((p) => p[0].toUpperCase()).join('');
  }

  sair() {
    this.auth.sair();
    this.router.navigate(['/login']);
  }
}

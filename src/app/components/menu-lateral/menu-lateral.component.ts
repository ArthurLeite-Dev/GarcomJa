/*
 * COMPONENTE: Menu lateral (barra de navegação com routerLink)   |   Responsável: INTEGRANTE A
 * Reaproveitado em todas as telas. Os links mudam conforme o tipo de usuário logado.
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

  sair() {
    this.auth.sair();
    this.router.navigate(['/login']);
  }
}

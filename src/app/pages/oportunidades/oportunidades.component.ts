/*
 * ──────────────────────────────────────────────────────────────
 *  TELA 4: Listagem de oportunidades (vista do GARÇOM)
 *  RESPONSÁVEL: INTEGRANTE B
 *  STATUS: versão inicial (lista simples) — serve para testar se API + Service + tela funcionam.
 * ──────────────────────────────────────────────────────────────
 *  O QUE B FAZ A PARTIR DAQUI:
 *   - Trocar a lista simples por CARTÕES (Bootstrap "card") como no protótipo: título,
 *     estabelecimento e bairro, selo de status, data, horário, local, remuneração e
 *     quantidade de vagas. Use *ngFor e {{ }}.
 *   - Barra de filtros: busca por texto, data e remuneração mínima. Ao clicar em "Filtrar",
 *     chamar VagaService.pesquisar({ texto, data, remuneracaoMinima }) e atualizar a lista.
 *   - Contador: "N oportunidades encontradas" (use vagas.length).
 *   - Botão "Ver detalhes" em cada cartão (já existe [routerLink] na versão inicial).
 *   - Mensagem amigável quando nenhuma vaga for encontrada.
 *
 *  Services que B usa: VagaService (listarDisponiveis, pesquisar).
 * ──────────────────────────────────────────────────────────────
 */
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Vaga } from '../../models/vaga';
import { VagaService } from '../../services/vaga.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-oportunidades',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './oportunidades.component.html',
  styleUrls: ['./oportunidades.component.css']
})
export class OportunidadesComponent implements OnInit {
  vagas: Vaga[] = [];

  constructor(private vagaService: VagaService, private auth: AuthService) {}

  ngOnInit() {
    // Só garçom entra aqui.
    if (!this.auth.protegerPagina('garcom')) {
      return;
    }
    this.vagaService.listarDisponiveis().subscribe((dados) => {
      this.vagas = dados;
    });
  }
}

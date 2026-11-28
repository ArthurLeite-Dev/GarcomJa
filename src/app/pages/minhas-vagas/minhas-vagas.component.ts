/*
 * ──────────────────────────────────────────────────────────────
 *  TELA 6: Gerenciamento de oportunidades ("Minhas vagas") — vista do ESTABELECIMENTO
 *  RESPONSÁVEL: INTEGRANTE C
 *  STATUS: versão inicial (tabela simples) — C continua daqui. É a tela do CRUD completo.
 * ──────────────────────────────────────────────────────────────
 *  O QUE C FAZ A PARTIR DAQUI:
 *   LISTAGEM
 *   - Tabela (Bootstrap "table") com título, data, horário, remuneração, profissionais e status.
 *   - Filtros "Todas / Abertas / Encerradas" (filtre o array no próprio componente).
 *   AÇÕES POR LINHA
 *   - Visualizar: mostrar os detalhes da vaga (ex.: um cartão abaixo da tabela).
 *   - Editar: preencher o formulário com os dados da vaga.
 *   - Excluir: confirm('Excluir esta vaga?') e depois VagaService.excluir(id) + recarregar a lista.
 *   FORMULÁRIO "NOVA VAGA / EDITAR VAGA"
 *   - Mostrado ao clicar em "Nova vaga" (sugestão: variável mostrarFormulario + *ngIf, sem modal).
 *   - Campos: título, data, horário, local, remuneração, quantidade de profissionais, descrição,
 *     status. Use [(ngModel)] e validações (campos obrigatórios, remuneração > 0).
 *   - Ao salvar: se a vaga tem id -> VagaService.atualizar(...) ; se não -> VagaService.criar(...)
 *     (na criação, estabelecimentoId = this.auth.sessao()!.perfilId e status 'Aberta').
 *   - Depois de salvar: recarregar a lista (this.carregar()) e fechar o formulário.
 *
 *  Services que C usa: VagaService (listarPorEstabelecimento, criar, atualizar, excluir), AuthService.
 * ──────────────────────────────────────────────────────────────
 */
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Vaga } from '../../models/vaga';
import { VagaService } from '../../services/vaga.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-minhas-vagas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './minhas-vagas.component.html',
  styleUrls: ['./minhas-vagas.component.css']
})
export class MinhasVagasComponent implements OnInit {
  vagas: Vaga[] = [];

  constructor(private vagaService: VagaService, private auth: AuthService) {}

  ngOnInit() {
    // Só estabelecimento entra aqui.
    if (!this.auth.protegerPagina('estabelecimento')) {
      return;
    }
    this.carregar();
  }

  /** Busca de novo as vagas do estabelecimento logado (chame depois de criar/editar/excluir). */
  carregar() {
    const sessao = this.auth.sessao();
    if (!sessao) {
      return;
    }
    this.vagaService.listarPorEstabelecimento(sessao.perfilId).subscribe((dados) => {
      this.vagas = dados;
    });
  }
}

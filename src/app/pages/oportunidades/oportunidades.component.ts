/*
 * ──────────────────────────────────────────────────────────────
 *  TELA 4: Listagem de oportunidades (vista do GARÇOM)
 *  RESPONSÁVEL: INTEGRANTE B   |   Tarefa B1   |   Ramo: feature/oportunidades
 *  STATUS: pronta
 * ──────────────────────────────────────────────────────────────
 *  O QUE A TELA FAZ:
 *   - Ao abrir, lista as vagas disponíveis (Aberta e Urgente) em CARTÕES do Bootstrap.
 *   - Barra de filtros: texto (cargo, local, bairro, descrição), data e remuneração mínima.
 *     Os filtros funcionam sozinhos ou combinados (VagaService.pesquisar).
 *   - Contador "N oportunidades encontradas" (vagas.length).
 *   - Mensagem amigável quando nenhuma vaga é encontrada, com o botão "Limpar filtros".
 *   - Aviso quando a API (JSON-Server) não responde.
 *   - Botão "Ver detalhes" em cada cartão leva para /oportunidades/:id.
 *
 *  Services usados: VagaService (listarDisponiveis, pesquisar) e AuthService.
 * ──────────────────────────────────────────────────────────────
 */
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Vaga } from '../../models/vaga';
import { VagaService } from '../../services/vaga.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-oportunidades',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './oportunidades.component.html',
  styleUrls: ['./oportunidades.component.css']
})
export class OportunidadesComponent implements OnInit {
  vagas: Vaga[] = [];

  // Campos da barra de filtros (ligados ao HTML com [(ngModel)]).
  texto = '';
  data = '';
  remuneracaoMinima: number | null = null;

  // Estado da tela.
  carregando = false;
  erro = '';

  constructor(private vagaService: VagaService, private auth: AuthService) {}

  ngOnInit() {
    // Só garçom entra aqui.
    if (!this.auth.protegerPagina('garcom')) {
      return;
    }
    this.carregarTodas();
  }

  /** Busca todas as vagas disponíveis, sem filtro. */
  carregarTodas() {
    this.carregando = true;
    this.erro = '';
    this.vagaService.listarDisponiveis().subscribe({
      next: (dados) => this.mostrar(dados),
      error: () => this.mostrarErro()
    });
  }

  /** Chamado pelo botão "Filtrar" (ou Enter em qualquer campo). */
  filtrar() {
    this.carregando = true;
    this.erro = '';
    this.vagaService.pesquisar({
      texto: this.texto.trim(),
      data: this.data,
      remuneracaoMinima: this.remuneracaoMinima ?? undefined
    }).subscribe({
      next: (dados) => this.mostrar(dados),
      error: () => this.mostrarErro()
    });
  }

  /** Zera os três filtros e volta a mostrar todas as vagas. */
  limparFiltros() {
    this.texto = '';
    this.data = '';
    this.remuneracaoMinima = null;
    this.carregarTodas();
  }

  /** true quando pelo menos um filtro está preenchido. */
  get temFiltro(): boolean {
    return this.texto.trim() !== '' || this.data !== '' || this.remuneracaoMinima !== null;
  }

  private mostrar(dados: Vaga[]) {
    this.vagas = dados;
    this.carregando = false;
  }

  private mostrarErro() {
    this.vagas = [];
    this.carregando = false;
    this.erro = 'Não foi possível carregar as oportunidades. O JSON-Server está rodando (npm run api)?';
  }
}

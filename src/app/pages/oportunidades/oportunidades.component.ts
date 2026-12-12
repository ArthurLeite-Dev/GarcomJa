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

  texto = '';
  data = '';
  remuneracaoMinima: number | null = null;

  carregando = false;
  erro = '';

  constructor(private vagaService: VagaService, private auth: AuthService) {}

  ngOnInit() {
    if (!this.auth.protegerPagina('garcom')) {
      return;
    }
    this.carregarTodas();
  }

  carregarTodas() {
    this.carregando = true;
    this.erro = '';
    this.vagaService.listarDisponiveis().subscribe({
      next: (dados) => this.mostrar(dados),
      error: () => this.mostrarErro()
    });
  }

  erroRemuneracao = '';

  filtrar() {
    this.erroRemuneracao = '';
    if (this.remuneracaoMinima !== null && (isNaN(Number(this.remuneracaoMinima)) || Number(this.remuneracaoMinima) < 0)) {
      this.erroRemuneracao = 'Informe um valor igual ou maior que zero.';
      return;
    }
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

  limparFiltros() {
    this.texto = '';
    this.data = '';
    this.remuneracaoMinima = null;
    this.erroRemuneracao = '';
    this.carregarTodas();
  }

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

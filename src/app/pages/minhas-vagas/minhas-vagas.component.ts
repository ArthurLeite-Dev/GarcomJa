/*
 * ──────────────────────────────────────────────────────────────
 *  TELA 6: Gerenciamento de oportunidades ("Minhas vagas") — vista do ESTABELECIMENTO
 *  RESPONSÁVEL: INTEGRANTE C
 *  STATUS: pronta (CRUD completo).
 * ──────────────────────────────────────────────────────────────
 *  - Tabela com as vagas do estabelecimento logado e ações (visualizar, editar, excluir).
 *  - Filtros Todas / Abertas / Encerradas ("Abertas" = tudo que não está Encerrada).
 *  - Formulário de nova vaga / edição (mostrarFormulario + *ngIf, sem modal).
 *
 *  Services usados: VagaService (listarPorEstabelecimento, criar, atualizar, excluir), AuthService.
 * ──────────────────────────────────────────────────────────────
 */
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StatusVaga, Vaga } from '../../models/vaga';
import { VagaService } from '../../services/vaga.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-minhas-vagas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './minhas-vagas.component.html',
  styleUrls: ['./minhas-vagas.component.css']
})
export class MinhasVagasComponent implements OnInit {
  vagas: Vaga[] = [];
  carregando = false;
  erro = '';
  mensagem = '';

  mostrarFormulario = false;
  filtro: 'todas' | 'abertas' | 'encerradas' = 'todas';
  vagaEmEdicao: Vaga = this.vagaEmBranco();
  vagaSelecionada: Vaga | null = null;
  errosFormulario: string[] = [];
  salvando = false;

  readonly opcoesStatus: StatusVaga[] = ['Aberta', 'Urgente', 'Encerrada'];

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
    this.carregando = true;
    this.erro = '';
    this.vagaService.listarPorEstabelecimento(sessao.perfilId).subscribe({
      next: (dados) => {
        this.vagas = dados.sort((a, b) => a.data.localeCompare(b.data));
        this.carregando = false;
      },
      error: () => {
        this.erro = 'Não foi possível carregar as vagas. O JSON-Server está rodando (npm run api)?';
        this.carregando = false;
      }
    });
  }

  get vagasFiltradas(): Vaga[] {
    if (this.filtro === 'abertas') {
      return this.vagas.filter(v => v.status !== 'Encerrada');
    }
    if (this.filtro === 'encerradas') {
      return this.vagas.filter(v => v.status === 'Encerrada');
    }
    return this.vagas;
  }

  contar(filtro: 'todas' | 'abertas' | 'encerradas'): number {
    if (filtro === 'abertas') {
      return this.vagas.filter(v => v.status !== 'Encerrada').length;
    }
    if (filtro === 'encerradas') {
      return this.vagas.filter(v => v.status === 'Encerrada').length;
    }
    return this.vagas.length;
  }

  vagaEmBranco(): Vaga {
    return {
      estabelecimentoId: 0, titulo: '', data: '', horario: '', local: '',
      remuneracao: 0, quantidade: 1, descricao: '', status: 'Aberta'
    };
  }

  novaVaga() {
    this.vagaEmEdicao = this.vagaEmBranco();
    this.errosFormulario = [];
    this.mensagem = '';
    this.mostrarFormulario = true;
  }

  editar(vaga: Vaga) {
    // cópia: assim a tabela não muda enquanto você digita
    this.vagaEmEdicao = { ...vaga };
    this.errosFormulario = [];
    this.mensagem = '';
    this.mostrarFormulario = true;
  }

  cancelar() {
    this.mostrarFormulario = false;
    this.errosFormulario = [];
  }

  visualizar(vaga: Vaga) {
    this.vagaSelecionada = vaga;
  }

  fecharDetalhes() {
    this.vagaSelecionada = null;
  }

  private validar(): string[] {
    const v = this.vagaEmEdicao;
    const erros: string[] = [];
    if (!v.titulo || !v.titulo.trim()) { erros.push('Informe o título.'); }
    if (!v.data) { erros.push('Informe a data.'); }
    if (!v.horario || !v.horario.trim()) { erros.push('Informe o horário.'); }
    if (!v.local || !v.local.trim()) { erros.push('Informe o local.'); }
    if (!v.remuneracao || v.remuneracao <= 0) { erros.push('A remuneração deve ser maior que zero.'); }
    if (!v.quantidade || v.quantidade < 1) { erros.push('A quantidade de profissionais deve ser pelo menos 1.'); }
    return erros;
  }

  salvar() {
    const sessao = this.auth.sessao();
    if (!sessao) { return; }

    this.errosFormulario = this.validar();
    if (this.errosFormulario.length > 0) { return; }

    // Garante números (o input pode devolver texto) e tira espaços sobrando.
    const v = this.vagaEmEdicao;
    v.titulo = v.titulo.trim();
    v.horario = v.horario.trim();
    v.local = v.local.trim();
    v.descricao = (v.descricao || '').trim();
    v.remuneracao = Number(v.remuneracao);
    v.quantidade = Number(v.quantidade);

    this.salvando = true;
    const editando = !!v.id;
    const requisicao = editando
      ? this.vagaService.atualizar(v)
      : this.vagaService.criar({ ...v, estabelecimentoId: sessao.perfilId });

    requisicao.subscribe({
      next: () => {
        this.salvando = false;
        this.mostrarFormulario = false;
        this.mensagem = editando ? 'Vaga atualizada.' : 'Vaga publicada.';
        // Se a vaga aberta nos detalhes foi editada, fecha o cartão para não mostrar dado velho.
        if (editando && this.vagaSelecionada?.id === v.id) {
          this.vagaSelecionada = null;
        }
        this.carregar();
      },
      error: () => {
        this.salvando = false;
        this.errosFormulario = ['Não foi possível salvar a vaga. Tente de novo.'];
      }
    });
  }

  excluir(vaga: Vaga) {
    if (!confirm('Excluir a vaga ' + vaga.titulo + '?')) { return; }
    this.vagaService.excluir(vaga.id!).subscribe({
      next: () => {
        if (this.vagaSelecionada?.id === vaga.id) {
          this.vagaSelecionada = null;
        }
        this.mensagem = 'Vaga excluída.';
        this.carregar();
      },
      error: () => {
        this.erro = 'Não foi possível excluir a vaga.';
      }
    });
  }
}

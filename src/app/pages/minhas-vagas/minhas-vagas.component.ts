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
import { ActivatedRoute } from '@angular/router';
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
  /** Erro de cada campo do formulário, mostrado embaixo do campo. */
  errosCampo: Record<string, string> = {};
  /** Data da vaga antes da edição: só uma data nova/alterada precisa ser de hoje em diante. */
  private dataOriginal = '';
  salvando = false;

  readonly opcoesStatus: StatusVaga[] = ['Aberta', 'Urgente', 'Encerrada'];

  constructor(private vagaService: VagaService, private auth: AuthService, private rota: ActivatedRoute) {}

  ngOnInit() {
    if (!this.auth.protegerPagina('estabelecimento')) {
      return;
    }
    this.carregar();
    // Botão "Publicar nova vaga" da tela de início chega aqui com ?nova=1
    if (this.rota.snapshot.queryParamMap.get('nova')) {
      this.novaVaga();
    }
  }

  /** busca de novo as vagas do estabelecimento logado (chama depois de criar/editar/excluir) READ (listar)*/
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

  // inicializa o form com os padrões zerados
  vagaEmBranco(): Vaga {
    return {
      estabelecimentoId: 0, titulo: '', data: '', horario: '', local: '',
      remuneracao: 0, quantidade: 1, descricao: '', status: 'Aberta'
    };
  }

  novaVaga() {
    this.vagaEmEdicao = this.vagaEmBranco();
    this.dataOriginal = '';
    this.limparErros();
    this.mensagem = '';
    this.mostrarFormulario = true;
    this.rolarAte('formulario-vaga');
  }

  editar(vaga: Vaga) {
    this.vagaEmEdicao = { ...vaga };
    this.dataOriginal = vaga.data;
    this.limparErros();
    this.mensagem = '';
    this.mostrarFormulario = true;
    this.rolarAte('formulario-vaga');
  }

  cancelar() {
    this.mostrarFormulario = false;
    this.limparErros();
  }

  visualizar(vaga: Vaga) {
    this.vagaSelecionada = vaga;
    this.rolarAte('detalhes-vaga');
  }

  /** Data de hoje no formato do input date (aaaa-mm-dd), no fuso de quem usa. */
  get hoje(): string {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  private limparErros() {
    this.errosFormulario = [];
    this.errosCampo = {};
  }

  /** Leva a tela até o formulário/detalhes, que ficam fora da vista quando a tabela é longa. */
  private rolarAte(id: string) {
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }

  fecharDetalhes() {
    this.vagaSelecionada = null;
  }

  private validar(): Record<string, string> {
    const v = this.vagaEmEdicao;
    const erros: Record<string, string> = {};
    const titulo = (v.titulo || '').trim();
    if (!titulo) {
      erros['titulo'] = 'Informe o título.';
    } else if (titulo.length < 3) {
      erros['titulo'] = 'O título precisa ter pelo menos 3 caracteres.';
    }
    if (!v.data) {
      erros['data'] = 'Informe a data.';
    } else if (v.data !== this.dataOriginal && v.data < this.hoje) {
      erros['data'] = 'A data não pode ser anterior a hoje.';
    }
    const horario = (v.horario || '').trim();
    const hora = '([01]?\\d|2[0-3]):[0-5]\\d';
    if (!horario) {
      erros['horario'] = 'Informe o horário.';
    } else if (!new RegExp(`^${hora}\\s*(às|as|a|-)\\s*${hora}$`, 'i').test(horario)) {
      erros['horario'] = 'Use o formato 18:00 às 23:30.';
    }
    const local = (v.local || '').trim();
    if (!local) {
      erros['local'] = 'Informe o local.';
    } else if (local.length < 5) {
      erros['local'] = 'Informe o endereço completo.';
    }
    if (v.remuneracao === null || v.remuneracao === undefined || Number(v.remuneracao) <= 0) {
      erros['remuneracao'] = 'A remuneração deve ser maior que zero.';
    } else if (Number(v.remuneracao) > 100000) {
      erros['remuneracao'] = 'Confira o valor da remuneração.';
    }
    const quantidade = Number(v.quantidade);
    if (v.quantidade === null || v.quantidade === undefined || !Number.isInteger(quantidade) || quantidade < 1) {
      erros['quantidade'] = 'Informe um número inteiro de profissionais (pelo menos 1).';
    } else if (quantidade > 100) {
      erros['quantidade'] = 'O máximo é 100 profissionais por vaga.';
    }
    return erros;
  }

  salvar() {
    const sessao = this.auth.sessao();
    if (!sessao) { return; }

    this.errosCampo = this.validar();
    if (Object.keys(this.errosCampo).length > 0) {
      this.errosFormulario = ['Corrija os campos destacados abaixo.'];
      return;
    }
    this.errosFormulario = [];

    const v = this.vagaEmEdicao;
    v.titulo = v.titulo.trim();
    v.horario = v.horario.trim();
    v.local = v.local.trim();
    v.descricao = (v.descricao || '').trim();
    v.remuneracao = Number(v.remuneracao);
    v.quantidade = Number(v.quantidade);

    this.salvando = true;
    // o botao salvar aqui serve tanto para o editar quanto para criar
    const editando = !!v.id;
    const requisicao = editando
      ? this.vagaService.atualizar(v)
      : this.vagaService.criar({ ...v, estabelecimentoId: sessao.perfilId });

    requisicao.subscribe({
      next: () => {
        this.salvando = false;
        this.mostrarFormulario = false;
        this.mensagem = editando ? 'Vaga atualizada.' : 'Vaga publicada.';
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

/*
 * ──────────────────────────────────────────────────────────────
 *  TELA 5: Detalhes da oportunidade (vista do GARÇOM)
 *  RESPONSÁVEL: INTEGRANTE B   |   Tarefa B2   |   Ramo: feature/detalhe-oportunidade
 *  STATUS: pronta
 * ──────────────────────────────────────────────────────────────
 *  O QUE A TELA FAZ:
 *   - Lê o :id do endereço (/oportunidades/3 -> 3) e mostra TODAS as informações da vaga:
 *     título, status, data, horário, local, profissionais, remuneração e descrição.
 *   - Cartão "Sobre o estabelecimento": nome, avaliação, bairro e cidade, telefone.
 *   - Botão "Voltar para oportunidades".
 *   - Botão "Tenho interesse":
 *       1. confere se o garçom já se candidatou (CandidaturaService.buscarPorVagaEGarcom);
 *       2. se não, cria a candidatura com status 'Pendente';
 *       3. mostra a mensagem e desabilita o botão.
 *     A mesma conferência roda ao abrir a página: quem já se candidatou vê o botão desabilitado.
 *   - Vaga Encerrada: o botão fica desabilitado.
 *   - Avisos de "vaga não encontrada" e de API desligada.
 *
 *  ATENÇÃO: a chave da candidatura é garconId (sem "m"). Veja models/candidatura.ts.
 *  Services usados: VagaService (buscarPorId), CandidaturaService e AuthService.
 * ──────────────────────────────────────────────────────────────
 */
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Vaga } from '../../models/vaga';
import { VagaService } from '../../services/vaga.service';
import { CandidaturaService } from '../../services/candidatura.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-detalhe-oportunidade',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './detalhe-oportunidade.component.html',
  styleUrls: ['./detalhe-oportunidade.component.css']
})
export class DetalheOportunidadeComponent implements OnInit {
  vaga: Vaga | null = null;

  // Estado da tela.
  carregando = true;
  erro = '';

  // Estado da candidatura.
  mensagem = '';
  mensagemEhErro = false;
  jaCandidatou = false;
  enviando = false;

  constructor(
    private rota: ActivatedRoute,
    private vagaService: VagaService,
    private candidaturaService: CandidaturaService,
    private auth: AuthService
  ) {}

  ngOnInit() {
    if (!this.auth.protegerPagina('garcom')) {
      return;
    }
    // Lê o número que está no endereço (/oportunidades/3 -> 3).
    const id = Number(this.rota.snapshot.paramMap.get('id'));
    this.vagaService.buscarPorId(id).subscribe({
      next: (v) => {
        this.vaga = v;
        this.carregando = false;
        this.verificarCandidatura();
      },
      error: (resposta) => {
        this.carregando = false;
        // 404 = a API respondeu, mas não existe vaga com esse número.
        this.erro = resposta.status === 404
          ? 'Vaga não encontrada. Ela pode ter sido excluída pelo estabelecimento.'
          : 'Não foi possível carregar a vaga. O JSON-Server está rodando (npm run api)?';
      }
    });
  }

  /** Ao abrir a página: se o garçom já se candidatou, desabilita o botão. */
  private verificarCandidatura() {
    const sessao = this.auth.sessao();
    if (!sessao || !this.vaga) { return; }

    this.candidaturaService.buscarPorVagaEGarcom(this.vaga.id!, sessao.perfilId).subscribe((existentes) => {
      if (existentes.length > 0) {
        this.jaCandidatou = true;
        this.mostrarMensagem('Você já se candidatou a esta vaga.');
      }
    });
  }

  /** Botão "Tenho interesse". */
  candidatar() {
    const sessao = this.auth.sessao();
    // "enviando" barra o clique duplo: o segundo clique chega antes de o botão ser desabilitado na tela.
    if (!sessao || !this.vaga || this.encerrada || this.jaCandidatou || this.enviando) { return; }
    const vagaId = this.vaga.id!;
    this.enviando = true;

    // Confere de novo antes de gravar, para nunca duplicar.
    this.candidaturaService
      .buscarPorVagaEGarcom(vagaId, sessao.perfilId)
      .subscribe({
        next: (existentes) => {
          if (existentes.length > 0) {
            this.enviando = false;
            this.jaCandidatou = true;
            this.mostrarMensagem('Você já se candidatou a esta vaga.');
            return;
          }
          this.candidaturaService.criar({
            vagaId: vagaId,
            garconId: sessao.perfilId,
            status: 'Pendente',
            criadaEm: new Date().toISOString()
          }).subscribe({
            next: () => {
              this.enviando = false;
              this.jaCandidatou = true;
              this.mostrarMensagem('Interesse registrado! O estabelecimento vai analisar.');
            },
            error: () => this.falhaAoEnviar()
          });
        },
        error: () => this.falhaAoEnviar()
      });
  }

  /** true quando a vaga já foi encerrada pelo estabelecimento. */
  get encerrada(): boolean {
    return this.vaga?.status === 'Encerrada';
  }

  /** Iniciais do estabelecimento para o círculo ("Bar do Zé" -> "BZ"). */
  get iniciais(): string {
    const nome = this.vaga?.estabelecimento?.nomeComercial ?? '';
    const ignorar = ['de', 'da', 'do', 'das', 'dos', 'e'];
    const palavras = nome.split(' ').filter((p) => p !== '' && !ignorar.includes(p.toLowerCase()));
    return palavras.slice(0, 2).map((p) => p[0].toUpperCase()).join('');
  }

  private mostrarMensagem(texto: string) {
    this.mensagem = texto;
    this.mensagemEhErro = false;
  }

  private falhaAoEnviar() {
    this.enviando = false;
    this.mensagem = 'Não foi possível registrar o interesse. Tente de novo em instantes.';
    this.mensagemEhErro = true;
  }
}

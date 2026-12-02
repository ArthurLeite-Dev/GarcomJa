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

  carregando = true;
  erro = '';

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
    const id = Number(this.rota.snapshot.paramMap.get('id'));
    this.vagaService.buscarPorId(id).subscribe({
      next: (v) => {
        this.vaga = v;
        this.carregando = false;
        this.verificarCandidatura();
      },
      error: (resposta) => {
        this.carregando = false;
        this.erro = resposta.status === 404
          ? 'Vaga não encontrada. Ela pode ter sido excluída pelo estabelecimento.'
          : 'Não foi possível carregar a vaga. O JSON-Server está rodando (npm run api)?';
      }
    });
  }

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

  candidatar() {
    const sessao = this.auth.sessao();
    if (!sessao || !this.vaga || this.encerrada || this.jaCandidatou || this.enviando) { return; }
    const vagaId = this.vaga.id!;
    this.enviando = true;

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

  get encerrada(): boolean {
    return this.vaga?.status === 'Encerrada';
  }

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

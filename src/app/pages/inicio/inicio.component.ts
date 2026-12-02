/*
 * ──────────────────────────────────────────────────────────────
 *  TELA 3: Página inicial
 *  RESPONSÁVEL: INTEGRANTE C
 *  STATUS: pronta.
 * ──────────────────────────────────────────────────────────────
 *  ESTABELECIMENTO:
 *   - Banner de boas-vindas com o botão "Publicar nova vaga" (leva para /minhas-vagas).
 *   - Indicadores calculados com dados reais da API: vagas abertas e candidaturas pendentes.
 *   - Lista "Próximas vagas": as 4 primeiras vagas abertas, ordenadas por data.
 *  GARÇOM:
 *   - Saudação + botão "Ver oportunidades".
 * ──────────────────────────────────────────────────────────────
 */
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService, Sessao } from '../../services/auth.service';
import { VagaService } from '../../services/vaga.service';
import { CandidaturaService } from '../../services/candidatura.service';
import { Vaga } from '../../models/vaga';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.css']
})
export class InicioComponent implements OnInit {
  sessao: Sessao | null = null;

  vagasAbertas: Vaga[] = [];
  candidaturasPendentes = 0;
  carregando = false;
  erro = '';

  constructor(
    public auth: AuthService,
    private vagaService: VagaService,
    private candidaturaService: CandidaturaService
  ) {}

  ngOnInit() {
    // Qualquer usuário logado pode ver o início; quem não está logado vai para o login.
    if (!this.auth.protegerPagina()) {
      return;
    }
    this.sessao = this.auth.sessao();
    if (this.auth.ehEstabelecimento()) {
      this.carregarIndicadores();
    }
  }

  private carregarIndicadores() {
    const sessao = this.auth.sessao();
    if (!sessao) { return; }

    this.carregando = true;
    this.erro = '';
    const erroDeConexao = 'Não foi possível carregar os indicadores. O JSON-Server está rodando (npm run api)?';

    this.vagaService.listarPorEstabelecimento(sessao.perfilId).subscribe({
      next: (vagas) => {
        this.vagasAbertas = vagas
          .filter(v => v.status !== 'Encerrada')
          .sort((a, b) => a.data.localeCompare(b.data));

        const idsDasMinhasVagas = vagas.map(v => v.id);
        this.candidaturaService.listar().subscribe({
          next: (todas) => {
            this.candidaturasPendentes = todas.filter(
              c => idsDasMinhasVagas.includes(c.vagaId) && c.status === 'Pendente'
            ).length;
            this.carregando = false;
          },
          error: () => {
            this.erro = erroDeConexao;
            this.carregando = false;
          }
        });
      },
      error: () => {
        this.erro = erroDeConexao;
        this.carregando = false;
      }
    });
  }
}

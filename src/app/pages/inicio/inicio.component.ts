/*
 * ──────────────────────────────────────────────────────────────
 *  TELA 3: Página inicial
 *  RESPONSÁVEL: INTEGRANTE C
 *  STATUS: em construção (mostra só a saudação).
 * ──────────────────────────────────────────────────────────────
 *  O QUE C FAZ AQUI (versão do ESTABELECIMENTO, como no protótipo):
 *   - Banner de boas-vindas com o nome de quem entrou e o botão "Publicar nova vaga"
 *     (leva para /minhas-vagas).
 *   - Indicadores calculados com dados reais da API (não digitados à mão):
 *       * vagas abertas        -> VagaService.listarPorEstabelecimento(...) e contar as não encerradas
 *       * candidaturas pendentes -> CandidaturaService.listar() e contar as "Pendente" das suas vagas
 *   - Lista "Próximas vagas" (as primeiras vagas abertas do estabelecimento).
 *   - Para o GARÇOM, esta tela pode ser simples: saudação + botão "Ver oportunidades".
 *
 *  Dica: a pessoa logada vem de this.auth.sessao() (nome, tipo e perfilId).
 * ──────────────────────────────────────────────────────────────
 */
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService, Sessao } from '../../services/auth.service';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.css']
})
export class InicioComponent implements OnInit {
  sessao: Sessao | null = null;

  constructor(public auth: AuthService) {}

  ngOnInit() {
    // Qualquer usuário logado pode ver o início; quem não está logado vai para o login.
    if (!this.auth.protegerPagina()) {
      return;
    }
    this.sessao = this.auth.sessao();
  }
}

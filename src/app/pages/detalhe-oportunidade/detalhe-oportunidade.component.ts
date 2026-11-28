/*
 * ──────────────────────────────────────────────────────────────
 *  TELA 5: Detalhes da oportunidade (vista do GARÇOM)
 *  RESPONSÁVEL: INTEGRANTE B
 *  STATUS: versão inicial — já lê o :id do endereço e busca a vaga.
 * ──────────────────────────────────────────────────────────────
 *  O QUE B FAZ A PARTIR DAQUI:
 *   - Mostrar TODAS as informações da vaga: título, estabelecimento (nome, bairro, telefone),
 *     status, data, horário, local, quantidade de profissionais, remuneração e descrição.
 *   - Botão "Voltar para oportunidades".
 *   - Botão "Tenho interesse":
 *       1. confira se o garçom já se candidatou: CandidaturaService.buscarPorVagaEGarcom(vagaId, garconId)
 *          (lista vazia = ainda não se candidatou)
 *       2. se não, crie a candidatura: CandidaturaService.criar({ vagaId, garconId, status: 'Pendente',
 *          criadaEm: new Date().toISOString() })
 *       3. mostre uma mensagem de sucesso e desabilite o botão.
 *      O garconId é this.auth.sessao()!.perfilId.
 *
 *  Services que B usa: VagaService (buscarPorId), CandidaturaService, AuthService.
 * ──────────────────────────────────────────────────────────────
 */
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Vaga } from '../../models/vaga';
import { VagaService } from '../../services/vaga.service';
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

  constructor(
    private rota: ActivatedRoute,
    private vagaService: VagaService,
    private auth: AuthService
  ) {}

  ngOnInit() {
    if (!this.auth.protegerPagina('garcom')) {
      return;
    }
    // Lê o número que está no endereço (/oportunidades/3 -> 3).
    const id = Number(this.rota.snapshot.paramMap.get('id'));
    this.vagaService.buscarPorId(id).subscribe((v) => {
      this.vaga = v;
    });
  }
}

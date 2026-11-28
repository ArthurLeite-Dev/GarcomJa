/*
 * MODELO: Vaga  (coleção "vagas")
 * Responsável: INTEGRANTE C
 *
 * estabelecimentoId liga a vaga ao estabelecimento que a publicou.
 * "estabelecimento" (com o objeto completo) só vem preenchido quando o Service
 * pede à API com "_expand=estabelecimento" (o JSON-Server "expande" a relação).
 */
import { Estabelecimento } from './estabelecimento';

export type StatusVaga = 'Aberta' | 'Urgente' | 'Encerrada';

export interface Vaga {
  id?: number;
  estabelecimentoId: number;
  titulo: string;
  data: string;        // formato AAAA-MM-DD, ex.: 2026-12-04
  horario: string;     // texto livre, ex.: 18:00 às 23:30
  local: string;
  remuneracao: number;
  quantidade: number;
  descricao: string;
  status: StatusVaga;
  estabelecimento?: Estabelecimento;
}

/** Filtros da tela de oportunidades (usados por VagaService.pesquisar). */
export interface FiltroVaga {
  texto?: string;
  data?: string;
  remuneracaoMinima?: number;
}

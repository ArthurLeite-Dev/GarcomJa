/*
 * MODELO: Candidatura  (coleção "candidaturas")
 * Responsável: INTEGRANTE B
 *
 * Liga um garçom a uma vaga.
 * ATENÇÃO ao nome "garconId" (sem "m"): o JSON-Server só consegue "expandir"
 * a relação se o nome da chave bater com o nome da coleção ("garcons" -> "garconId").
 * "vaga" e "garcon" só vêm preenchidos quando o Service usa "_expand".
 */
import { Vaga } from './vaga';
import { Garcom } from './garcom';

export type StatusCandidatura = 'Pendente' | 'Aceita' | 'Recusada';

export interface Candidatura {
  id?: number;
  vagaId: number;
  garconId: number;
  status: StatusCandidatura;
  criadaEm: string;    // data e hora em formato ISO (new Date().toISOString())
  vaga?: Vaga;
  garcon?: Garcom;
}

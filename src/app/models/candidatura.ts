import { Vaga } from './vaga';
import { Garcom } from './garcom';

export type StatusCandidatura = 'Pendente' | 'Aceita' | 'Recusada';

export interface Candidatura {
  id?: number;
  vagaId: number;
  garconId: number;
  status: StatusCandidatura;
  criadaEm: string;
  vaga?: Vaga;
  garcon?: Garcom;
}

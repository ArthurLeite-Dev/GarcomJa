import { Estabelecimento } from './estabelecimento';

export type StatusVaga = 'Aberta' | 'Urgente' | 'Encerrada';

export interface Vaga {
  id?: number;
  estabelecimentoId: number;
  titulo: string;
  data: string;
  horario: string;
  local: string;
  remuneracao: number;
  quantidade: number;
  descricao: string;
  status: StatusVaga;
  estabelecimento?: Estabelecimento;
}

export interface FiltroVaga {
  texto?: string;
  data?: string;
  remuneracaoMinima?: number;
}

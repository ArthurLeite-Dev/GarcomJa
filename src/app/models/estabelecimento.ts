export interface Estabelecimento {
  id?: number;
  usuarioId: number;
  nomeComercial: string;
  responsavel: string;
  telefone: string;
  endereco?: string;
  bairro?: string;
  cidade?: string;
  descricao?: string;
  avaliacao?: number;
}

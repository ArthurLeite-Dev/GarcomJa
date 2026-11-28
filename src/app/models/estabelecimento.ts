/*
 * MODELO: Estabelecimento  (coleção "estabelecimentos")
 * Responsável: INTEGRANTE A
 *
 * usuarioId liga este perfil ao usuário de login (coleção "usuarios").
 */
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

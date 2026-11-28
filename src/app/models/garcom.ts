/*
 * MODELO: Garcom  (coleção "garcons")
 * Responsável: INTEGRANTE A
 *
 * usuarioId liga este perfil ao usuário de login (coleção "usuarios").
 */
export interface Garcom {
  id?: number;
  usuarioId: number;
  nome: string;
  telefone: string;
  cidade?: string;
  experienciaAnos?: number;
  disponibilidade?: string[];
  sobreMim?: string;
  avaliacao?: number;
}

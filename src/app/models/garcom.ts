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

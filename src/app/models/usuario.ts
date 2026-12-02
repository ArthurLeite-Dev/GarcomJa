export type TipoUsuario = 'estabelecimento' | 'garcom';

export interface Usuario {
  id?: number;
  nome: string;
  email: string;
  senha: string;
  tipo: TipoUsuario;
}

/*
 * MODELO: Usuario  (coleção "usuarios" do db.json)
 * Responsável: INTEGRANTE A
 *
 * Um "modelo" (interface) é a ficha que descreve o formato de um registro.
 * O "?" depois de um nome (id?) significa "opcional": ao cadastrar um registro novo
 * o id ainda não existe, quem gera é o JSON-Server.
 */
export type TipoUsuario = 'estabelecimento' | 'garcom';

export interface Usuario {
  id?: number;
  nome: string;
  email: string;
  senha: string;
  tipo: TipoUsuario;
}

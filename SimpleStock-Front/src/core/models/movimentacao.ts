import { Produto } from './produto';

export interface Movimentacao {
  id?: number;

  produtoId?: number;
  produto?: Produto;
  quantidade: number;
  tipo: 'ENTRADA' | 'SAIDA' | string;

  data?: string; // ISO date
  dataMovimentacao?: string;
  observacao?: string;
}

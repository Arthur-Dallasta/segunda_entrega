export interface Categoria {
  id?: number;
  nome?: string;
}

export interface Produto {
  codigoBarras?: string;
  id?: number;
  nome: string;
  descricao?: string;
  preco?: number;
  quantidade?: number;
  categorias?: Categoria[];
}

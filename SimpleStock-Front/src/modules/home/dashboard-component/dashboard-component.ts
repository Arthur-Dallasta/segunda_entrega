import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProdutoService } from '../../../core/services/produto-service';
import { CategoriaService } from '../../../core/services/categoria-service';
import { MovimentacaoService } from '../../../core/services/movimentacao-service';
import { Produto } from '../../../core/models/produto';
import { Movimentacao } from '../../../core/models/movimentacao';

@Component({
  selector: 'app-dashboard-component',
  imports: [CommonModule],
  templateUrl: './dashboard-component.html',
  styleUrl: './dashboard-component.css',
})
export class DashboardComponent implements OnInit {
  totalProdutos = 0;
  totalCategorias = 0;
  totalEntrada = 0;
  totalSaida = 0;
  produtos: Produto[] = [];
  movimentacoes: Movimentacao[] = [];
  recentMovimentacoes: Movimentacao[] = [];
  lowStock: Produto[] = [];
  loading = false;

  constructor(
    private produtoService: ProdutoService,
    private categoriaService: CategoriaService,
    private movimentacaoService: MovimentacaoService
  ) {}

  ngOnInit(): void {
    this.loadAll();
  }

  private loadAll() {
    this.loading = true;

    this.produtoService.getProdutos().subscribe({
      next: (p) => {
        this.produtos = p || [];
        this.totalProdutos = this.produtos.length;
        this.lowStock = this.produtos.filter((prod) => (prod.quantidade ?? 0) <= 5);
      },
      error: (err) => {
        console.error('Erro carregando produtos', err);
      },
    });

    this.categoriaService.getCategorias().subscribe({
      next: (c) => (this.totalCategorias = (c || []).length),
      error: (err) => console.error('Erro carregando categorias', err),
    });

    this.movimentacaoService.getMovimentacoes().subscribe({
      next: (m) => {
        this.movimentacoes = m || [];
        this.totalEntrada = this.movimentacoes.filter((x) => x.tipo === 'ENTRADA').length;
        this.totalSaida = this.movimentacoes.filter((x) => x.tipo === 'SAIDA').length;
       
        const getTime = (m: any) => {
          const d = m?.data || m?.dataMovimentacao || m?.createdAt || m?.timestamp || null;
          const t = d ? new Date(d).getTime() : 0;
          return isNaN(t) ? 0 : t;
        };

        this.recentMovimentacoes = [...this.movimentacoes]
          .sort((a, b) => getTime(b) - getTime(a))
          .slice(0, 6);
        this.loading = false;
      },
      error: (err) => {
        console.error('Erro carregando movimentacoes', err);
        this.loading = false;
      },
    });
  }
}

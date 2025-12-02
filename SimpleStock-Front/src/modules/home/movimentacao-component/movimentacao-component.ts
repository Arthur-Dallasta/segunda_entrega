import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Movimentacao } from '../../../core/models/movimentacao';
import { MovimentacaoService } from '../../../core/services/movimentacao-service';
import { Produto } from '../../../core/models/produto';
import { ProdutoService } from '../../../core/services/produto-service';

@Component({
  selector: 'app-movimentacao-component',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './movimentacao-component.html',
  styleUrl: './movimentacao-component.css',
})
export class MovimentacaoComponent implements OnInit {
  form: FormGroup;
  dados: Movimentacao[] = [];
  produtos: Produto[] = [];
  loading = false;
  successMessage: string | null = null;
  errorMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    private movimentacaoService: MovimentacaoService,
    private produtoService: ProdutoService
  ) {
    this.form = this.fb.group({
      produtoId: [null, [Validators.required]],
      tipo: ['ENTRADA', [Validators.required]],
      quantidade: [null, [Validators.required, Validators.min(1)]],
      observacao: [null],
    });
  }

  ngOnInit(): void {
    this.load();
    this.produtoService.getProdutos().subscribe({ next: (p) => (this.produtos = p) });
  }

  private load() {
    this.movimentacaoService.getMovimentacoes().subscribe({
      next: (d) => {
        const arr = d || [];
        const getTime = (m: any) => {
          const date = m?.data || m?.dataMovimentacao || m?.createdAt || m?.timestamp || null;
          const t = date ? new Date(date).getTime() : 0;
          return isNaN(t) ? 0 : t;
        };
        this.dados = arr.slice().sort((a, b) => getTime(b) - getTime(a));
      },
    });
  }

  adicionar() {
    this.clearMessages();
    if (this.form.valid) {
      this.loading = true;
      const raw = this.form.value;
      const payload: any = {
        tipo: raw.tipo,
        quantidade: raw.quantidade,
        observacao: raw.observacao,
        produto: { id: Number(raw.produtoId) },
      };
      this.movimentacaoService.create(payload).subscribe({
        next: (m) => {
          this.dados = [m, ...this.dados].slice().sort((a, b) => {
            const getTime = (x: any) => {
              const date = x?.data || x?.dataMovimentacao || x?.createdAt || x?.timestamp || null;
              const t = date ? new Date(date).getTime() : 0;
              return isNaN(t) ? 0 : t;
            };
            return getTime(b) - getTime(a);
          });
          this.successMessage = 'Movimentação registrada.';
          this.resetForm();
          this.loading = false;
        },
        error: (err: any) => {
          const backendMsg = err?.error?.message;
          const fallback = err?.message || 'Erro ao registrar movimentação.';
          this.errorMessage = backendMsg || (err?.error ? JSON.stringify(err.error) : fallback);
          console.error('Erro ao criar movimentação:', err);
          this.loading = false;
        },
      });
    } else {
      this.errorMessage = 'Formulário inválido. Verifique os campos.';
    }
  }

  deletar(m: Movimentacao) {
    if (!m.id) return;
    this.clearMessages();
    this.loading = true;
    this.movimentacaoService.delete(m.id).subscribe({
      next: () => {
        this.dados = this.dados.filter((d) => d.id !== m.id);
        this.successMessage = 'Movimentação removida.';
        this.loading = false;
      },
      error: (err: any) => {
        const backendMsg = err?.error?.message;
        const fallback = err?.message || 'Erro ao deletar movimentação.';
        this.errorMessage = backendMsg || (err?.error ? JSON.stringify(err.error) : fallback);
        console.error('Erro ao deletar movimentação:', err);
        this.loading = false;
      },
    });
  }

  resetForm() {
    this.form.reset({ tipo: 'ENTRADA' });
    this.loading = false;
  }

  clearMessages() {
    this.successMessage = null;
    this.errorMessage = null;
  }
}

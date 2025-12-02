import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Produto } from '../../../core/models/produto';
import { ProdutoService } from '../../../core/services/produto-service';
import { CategoriaService } from '../../../core/services/categoria-service';
import { Categoria } from '../../../core/models/categoria';

@Component({
  selector: 'app-produto-component',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './produto-component.html',
  styleUrl: './produto-component.css',
})
export class ProdutoComponent implements OnInit {
  form: FormGroup;
  dados: Produto[] = [];
  categorias: Categoria[] = [];
  editing = false;
  loading = false;
  successMessage: string | null = null;
  errorMessage: string | null = null;

  constructor(
    private produtoService: ProdutoService,
    private categoriaService: CategoriaService,
    private fb: FormBuilder
  ) {
    this.form = this.fb.group({
      codigoBarras: [null, [Validators.required]],
      id: [null],
      nome: [null, [Validators.required]],
      descricao: [null],
      preco: [null],
      quantidade: [null],
      categorias: [null],
    });
  }

  ngOnInit(): void {
    this.load();
    this.categoriaService.getCategorias().subscribe({ next: (cats) => (this.categorias = cats) });
  }

  private load() {
    this.produtoService.getProdutos().subscribe({
      next: (dados) => {
        this.dados = (dados || []).slice().sort(this.compareProdutos);
      },
    });
  }

  private compareProdutos = (a: Produto, b: Produto) => {
    const na = (a.nome || '').toString().toLowerCase();
    const nb = (b.nome || '').toString().toLowerCase();
    if (na < nb) return -1;
    if (na > nb) return 1;
    return (a.id ?? 0) - (b.id ?? 0);
  };

  adicionarProduto() {
    this.clearMessages();
    const pre = this.form.value;
    if (!pre.codigoBarras || !String(pre.codigoBarras).trim()) {
      this.form.patchValue({ codigoBarras: this.generateCodigo() });
    }

    if (this.form.valid) {
      this.loading = true;
      const raw = this.form.value;
      const categoriaId = raw.categorias ? Number(raw.categorias) : null;
      const payload: Produto = {
        codigoBarras: raw.codigoBarras,
        nome: raw.nome,
        descricao: raw.descricao,
        preco: raw.preco,
        quantidade: raw.quantidade,
        categorias: categoriaId ? [{ id: categoriaId, nome: undefined }] : [],
      } as Produto;
      this.produtoService.create(payload).subscribe({
        next: (p) => {
          this.dados = [p, ...this.dados];
          this.dados = this.dados.slice().sort(this.compareProdutos);
          this.successMessage = 'Produto adicionado com sucesso.';
          this.resetForm();
          this.loading = false;
        },
        error: (err) => {
          const backendMsg = err?.error?.message;
          const fallback = err?.message || 'Erro ao adicionar produto.';
          this.errorMessage = backendMsg || (err?.error ? JSON.stringify(err.error) : fallback);
          console.error('Erro ao criar produto:', err);
          this.loading = false;
        },
      });
    } else {
      this.errorMessage = 'Formulário inválido. Verifique os campos.';
    }
  }

  editar(produto: Produto) {
    this.editing = true;
    let catId: number | null = null;
    if (produto.categorias) {
      // suportar Set ou Array
      const first = Array.isArray(produto.categorias)
        ? produto.categorias[0]
        : Array.from(produto.categorias as any)[0];
      if (first && (first as any).id != null) catId = Number((first as any).id);
    }
    this.form.setValue({
      codigoBarras: (produto as any).codigoBarras || null,
      id: produto.id,
      nome: produto.nome,
      descricao: produto.descricao,
      preco: produto.preco,
      quantidade: produto.quantidade,
      categorias: catId,
    });
  }

  atualizar() {
    this.clearMessages();
    const pre = this.form.value;
    if (!pre.codigoBarras || !String(pre.codigoBarras).trim()) {
      this.form.patchValue({ codigoBarras: this.generateCodigo() });
    }

    if (this.form.valid) {
      this.loading = true;
      const raw = this.form.value;
      const categoriaId = raw.categorias ? Number(raw.categorias) : null;
      const payload: Produto = {
        codigoBarras: raw.codigoBarras,
        id: raw.id,
        nome: raw.nome,
        descricao: raw.descricao,
        preco: raw.preco,
        quantidade: raw.quantidade,
        categorias: categoriaId ? [{ id: categoriaId, nome: undefined }] : [],
      } as Produto;
      this.produtoService.update(payload).subscribe({
        next: (updated) => {
          this.dados = this.dados.map((d) => (d.id === updated.id ? updated : d));
          this.dados = this.dados.slice().sort(this.compareProdutos);
          this.successMessage = 'Produto atualizado.';
          this.resetForm();
          this.loading = false;
        },
        error: (err) => {
          const backendMsg = err?.error?.message;
          const fallback = err?.message || 'Erro ao atualizar produto.';
          this.errorMessage = backendMsg || (err?.error ? JSON.stringify(err.error) : fallback);
          console.error('Erro ao atualizar produto:', err);
          this.loading = false;
        },
      });
    } else {
      this.errorMessage = 'Formulário inválido. Verifique os campos.';
    }
  }

  deletar(produto: Produto) {
    if (!produto.id) return;
    this.clearMessages();
    this.loading = true;
    this.produtoService.delete(produto.id).subscribe({
      next: () => {
        this.dados = this.dados.filter((d) => d.id !== produto.id);
        this.successMessage = 'Produto removido.';
        this.loading = false;
      },
      error: (err) => {
        const backendMsg = err?.error?.message;
        const fallback = err?.message || 'Erro ao deletar produto.';
        this.errorMessage = backendMsg || (err?.error ? JSON.stringify(err.error) : fallback);
        console.error('Erro ao deletar produto:', err);
        this.loading = false;
      },
    });
  }

  protected resetForm() {
    this.form.reset();
    this.editing = false;
    this.loading = false;
  }

  private clearMessages() {
    this.successMessage = null;
    this.errorMessage = null;
  }

  private generateCodigo(): string {
    const ts = Date.now().toString(36);
    const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
    return `PR-${ts}-${rand}`;
  }
}

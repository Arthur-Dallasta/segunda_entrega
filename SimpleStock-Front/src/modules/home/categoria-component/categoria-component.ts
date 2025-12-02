import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Categoria } from '../../../core/models/categoria';
import { CategoriaService } from '../../../core/services/categoria-service';

@Component({
  selector: 'app-categoria-component',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './categoria-component.html',
  styleUrl: './categoria-component.css',
})
export class CategoriaComponent implements OnInit {
  form: FormGroup;
  dados: Categoria[] = [];
  editing = false;
  loading = false;
  successMessage: string | null = null;
  errorMessage: string | null = null;

  constructor(private categoriaService: CategoriaService, private fb: FormBuilder) {
    this.form = this.fb.group({
      id: [null],
      nome: [null, [Validators.required]],
      descricao: [null],
    });
  }

  ngOnInit(): void {
    this.load();
  }

  private load() {
    this.categoriaService
      .getCategorias()
      .subscribe({
        next: (cats) => (this.dados = (cats || []).slice().sort(this.compareCategorias)),
      });
  }

  private compareCategorias = (a: Categoria, b: Categoria) => {
    const na = (a.nome || '').toString().toLowerCase();
    const nb = (b.nome || '').toString().toLowerCase();
    if (na < nb) return -1;
    if (na > nb) return 1;
    return (a.id ?? 0) - (b.id ?? 0);
  };

  adicionar() {
    this.clearMessages();
    if (this.form.valid) {
      this.loading = true;
      const payload = {
        nome: this.form.value.nome,
        descricao: this.form.value.descricao,
      } as Categoria;
      this.categoriaService.create(payload).subscribe({
        next: (c) => {
          this.dados = [c, ...this.dados].slice().sort(this.compareCategorias);
          this.successMessage = 'Categoria adicionada com sucesso.';
          this.resetForm();
          this.loading = false;
        },
        error: (err) => {
          this.errorMessage = err?.error?.message || 'Erro ao adicionar categoria.';
          console.error('Erro ao criar categoria:', err);
          this.loading = false;
        },
      });
    } else {
      this.errorMessage = 'Formulário inválido. Verifique os campos.';
    }
  }

  editar(c: Categoria) {
    this.editing = true;
    this.form.setValue({ id: c.id, nome: c.nome, descricao: c.descricao || null });
  }

  atualizar() {
    this.clearMessages();
    if (this.form.valid) {
      this.loading = true;
      const payload = this.form.value as Categoria;
      this.categoriaService.update(payload).subscribe({
        next: (updated) => {
          this.dados = this.dados
            .map((d) => (d.id === updated.id ? updated : d))
            .slice()
            .sort(this.compareCategorias);
          this.successMessage = 'Categoria atualizada.';
          this.resetForm();
          this.loading = false;
        },
        error: (err) => {
          this.errorMessage = err?.error?.message || 'Erro ao atualizar categoria.';
          console.error('Erro ao atualizar categoria:', err);
          this.loading = false;
        },
      });
    } else {
      this.errorMessage = 'Formulário inválido. Verifique os campos.';
    }
  }

  deletar(c: Categoria) {
    if (!c.id) return;
    this.clearMessages();
    this.loading = true;
    this.categoriaService.delete(c.id).subscribe({
      next: () => {
        this.dados = this.dados.filter((d) => d.id !== c.id);
        this.successMessage = 'Categoria removida.';
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = err?.error?.message || 'Erro ao deletar categoria.';
        console.error('Erro ao deletar categoria:', err);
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
}

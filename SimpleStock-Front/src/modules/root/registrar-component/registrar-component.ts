import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { UsuarioService } from '../../../core/services/usuario-service';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth-service';

@Component({
  selector: 'app-registrar-component',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './registrar-component.html',
  styleUrl: './registrar-component.css',
})
export class RegistrarComponent {
  form: FormGroup;
  errorMessage: string | null = null;
  successMessage: string | null = null;
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private usuarioService: UsuarioService,
    private router: Router,
    private authService: AuthService
  ) {
    this.form = this.fb.group({
      nome: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      senha: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  onSubmit() {
    this.errorMessage = null;
    this.successMessage = null;

    if (!this.form.valid) return;

    this.isLoading = true;
    const payload = {
      nome: this.form.value.nome,
      email: this.form.value.email,
      senha: this.form.value.senha,
    };

    this.usuarioService.register(payload).subscribe({
      next: (res) => {
        this.isLoading = false;
        this.successMessage = 'Usuário registrado com sucesso!';
        if (res && res.token) {
          this.authService.setToken(res.token);
          setTimeout(() => this.authService.redirect(), 1000);
        } else {
          setTimeout(() => this.router.navigateByUrl('/login'), 1000);
        }
      },
      error: (err) => {
        this.isLoading = false;
        if (err.error && err.error.message) {
          this.errorMessage = err.error.message;
        } else if (err.status === 400) {
          this.errorMessage = 'Dados inválidos. Verifique se o email já não está cadastrado.';
        } else if (err.status === 409) {
          this.errorMessage = 'Email já cadastrado. Tente fazer login ou use outro email.';
        } else if (err.status === 0) {
          this.errorMessage = 'Erro de conexão. Verifique se o servidor está online.';
        } else {
          this.errorMessage = `Erro ao registrar: ${err.status} ${err.statusText}`;
        }
        console.error('Erro ao registrar:', err);
      },
    });
  }
}

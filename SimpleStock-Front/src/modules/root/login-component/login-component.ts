import { Component } from '@angular/core';
import { MatError, MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatButton } from '@angular/material/button';
import { MatCardActions } from '@angular/material/card';
import { Router, RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login-component',
  imports: [
    CommonModule,
    RouterModule,
    MatFormField,
    MatInput,
    MatButton,
    MatCardActions,
    MatLabel,
    MatError,
    ReactiveFormsModule,
  ],
  templateUrl: './login-component.html',
  styleUrl: './login-component.css',
})
export class LoginComponent {
  form: FormGroup;
  errorMessage: string | null = null;
  isLoading = false;

  constructor(private authService: AuthService, private fb: FormBuilder, private router: Router) {
    this.form = this.fb.group({
      login: ['', [Validators.required, Validators.email]],
      senha: ['', [Validators.required]],
    });
  }

  protected onSubmit() {
    this.errorMessage = null;
    if (this.form.valid) {
      this.isLoading = true;
      const { login, senha } = this.form.value;

      this.authService.login(login, senha).subscribe({
        next: (response) => {
          console.log('Login com sucesso, token', response.token);
          this.authService.setToken(response.token);
          this.isLoading = false;
          this.router.navigate(['/home']);
        },
        error: (err) => {
          this.isLoading = false;
          if (err.error && err.error.message) {
            this.errorMessage = err.error.message;
          } else if (err.status === 401) {
            this.errorMessage = 'Email ou senha incorretos';
          } else if (err.status === 400) {
            this.errorMessage = 'Requisição inválida. Verifique os dados inseridos.';
          } else if (err.status === 0) {
            this.errorMessage = 'Erro de conexão. Verifique se o servidor está online.';
          } else {
            this.errorMessage = `Erro ao fazer login: ${err.status} ${err.statusText}`;
          }
          console.error('Login falhou:', err);
        },
      });
    }
  }
}

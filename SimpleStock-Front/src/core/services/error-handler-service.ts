import { Injectable } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ErrorHandlerService {
  getErrorMessage(error: HttpErrorResponse, contextAction: string = 'Operação'): string {
    console.error(`[${contextAction}] Erro:`, error);

    // Se há mensagem customizada do backend
    if (error.error?.message) {
      return error.error.message;
    }

    // Erros por status code
    switch (error.status) {
      case 0:
        return `Erro de conexão. Verifique se o servidor está online.`;
      case 400:
        return `${contextAction}: Dados inválidos. Verifique os campos preenchidos.`;
      case 401:
        return `${contextAction}: Não autorizado. Faça login novamente.`;
      case 403:
        return `${contextAction}: Acesso negado.`;
      case 404:
        return `${contextAction}: Recurso não encontrado.`;
      case 409:
        return `${contextAction}: Conflito. Registro duplicado ou em estado inválido.`;
      case 500:
        return `${contextAction}: Erro no servidor. Tente novamente mais tarde.`;
      case 503:
        return `${contextAction}: Servidor indisponível. Tente novamente mais tarde.`;
      default:
        return `${contextAction}: Erro ${error.status} ${error.statusText}`;
    }
  }

  logError(error: any, context: string = 'Erro'): void {
    console.error(`[${context}]`, {
      status: error?.status,
      message: error?.message,
      body: error?.error,
      timestamp: new Date().toISOString(),
    });
  }
}

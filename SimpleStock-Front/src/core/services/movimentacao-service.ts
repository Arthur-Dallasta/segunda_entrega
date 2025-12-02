import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { env } from '../../environment/enviorenment';
import { Observable } from 'rxjs';
import { Movimentacao } from '../models/movimentacao';

@Injectable({ providedIn: 'root' })
export class MovimentacaoService {
  constructor(private http: HttpClient) {}

  create(mov: Movimentacao): Observable<Movimentacao> {

    return this.http.post<Movimentacao>(env.apiUrl + '/movimentacao', mov);
  }

  getMovimentacoes(): Observable<Movimentacao[]> {
    return this.http.get<Movimentacao[]>(env.apiUrl + '/movimentacao/listar');
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(env.apiUrl + `/movimentacao/${id}`);
  }
}

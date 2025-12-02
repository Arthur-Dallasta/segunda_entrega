import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { env } from '../../environment/enviorenment';
import { Observable } from 'rxjs';
import { Produto } from '../models/produto';

@Injectable({ providedIn: 'root' })
export class ProdutoService {
  constructor(private http: HttpClient) {}

  getProdutos(): Observable<Produto[]> {
    return this.http.get<Produto[]>(env.apiUrl + '/produto/listar');
  }

  getProduto(id: number): Observable<Produto> {
    return this.http.get<Produto>(env.apiUrl + `/produto/${id}`);
  }

  create(produto: Produto): Observable<Produto> {
    return this.http.post<Produto>(env.apiUrl + '/produto', produto);
  }

  update(produto: Produto): Observable<Produto> {

    return this.http.post<Produto>(env.apiUrl + '/produto', produto);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(env.apiUrl + `/produto/${id}`);
  }
}

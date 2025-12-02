import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { env } from '../../environment/enviorenment';
import { Observable } from 'rxjs';
import { Categoria } from '../models/categoria';

@Injectable({ providedIn: 'root' })
export class CategoriaService {
  constructor(private http: HttpClient) {}

  getCategorias(): Observable<Categoria[]> {
    return this.http.get<Categoria[]>(env.apiUrl + '/categoria/listar');
  }

  create(categoria: Categoria): Observable<Categoria> {
    return this.http.post<Categoria>(env.apiUrl + '/categoria', categoria);
  }

  update(categoria: Categoria): Observable<Categoria> {
   
    return this.http.post<Categoria>(env.apiUrl + '/categoria', categoria);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(env.apiUrl + `/categoria/${id}`);
  }
}

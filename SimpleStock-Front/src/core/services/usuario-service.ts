import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { env } from '../../environment/enviorenment';
import { Observable } from 'rxjs';
import { Usuario } from '../models/usuario';

@Injectable({
  providedIn: 'root',
})
export class UsuarioService {
  constructor(private http: HttpClient) {}

  register(usuario: any): Observable<any> {

    return this.http.post<any>(env.apiUrl + '/usuario', usuario);
  }

  getUsuarios(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(env.apiUrl + '/usuario');
  }

  update(usuario: Usuario): Observable<Usuario> {
    return this.http.put<Usuario>(env.apiUrl + '/usuario', usuario);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(env.apiUrl + `/usuario/${id}`);
  }
}

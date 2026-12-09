import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { Mensaje, RespuestaLogin, Usuario } from '../models/modelos';

export interface DatosRegistro {
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
  contra: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private url = environment.apiUrl + '/auth';

  constructor(private http: HttpClient) {}

  login(email: string, contra: string): Observable<RespuestaLogin> {
    return this.http.post<RespuestaLogin>(this.url + '/login', { email, contra }).pipe(
      tap((respuesta) => {
        localStorage.setItem('token', respuesta.token);
        localStorage.setItem('usuario', JSON.stringify(respuesta.usuario));
      }),
    );
  }

  registro(datos: DatosRegistro): Observable<Mensaje> {
    return this.http.post<Mensaje>(this.url + '/registro', datos);
  }

  salir() {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
  }

  usuario(): Usuario | null {
    return JSON.parse(localStorage.getItem('usuario') || 'null');
  }

  token(): string | null {
    return localStorage.getItem('token');
  }

  tieneRol(rol: string): boolean {
    return !!this.token() && this.usuario()?.rol === rol;
  }
}

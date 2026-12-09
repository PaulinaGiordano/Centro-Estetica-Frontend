import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Cliente, Mensaje } from '../models/modelos';

export interface DatosCliente {
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
  contra?: string;
}

@Injectable({ providedIn: 'root' })
export class ClientesService {
  private url = environment.apiUrl + '/clientes';

  constructor(private http: HttpClient) {}

  listar(): Observable<Cliente[]> {
    return this.http.get<Cliente[]>(this.url);
  }

  crear(datos: DatosCliente): Observable<Mensaje> {
    return this.http.post<Mensaje>(this.url, datos);
  }

  modificar(id: number, datos: DatosCliente): Observable<Mensaje> {
    return this.http.put<Mensaje>(this.url + '/' + id, datos);
  }

  borrar(id: number): Observable<Mensaje> {
    return this.http.delete<Mensaje>(this.url + '/' + id);
  }
}

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Mensaje, Tratamiento } from '../models/modelos';

export interface DatosTratamiento {
  nombre: string;
  descripcion: string;
  duracion: number;
  idEspecialidad: number;
}

@Injectable({ providedIn: 'root' })
export class TratamientosService {
  private url = environment.apiUrl + '/tratamientos';

  constructor(private http: HttpClient) {}

  listar(): Observable<Tratamiento[]> {
    return this.http.get<Tratamiento[]>(this.url);
  }

  obtener(id: number): Observable<Tratamiento> {
    return this.http.get<Tratamiento>(this.url + '/' + id);
  }

  crear(datos: DatosTratamiento): Observable<Mensaje> {
    return this.http.post<Mensaje>(this.url, datos);
  }

  modificar(id: number, datos: DatosTratamiento): Observable<Mensaje> {
    return this.http.put<Mensaje>(this.url + '/' + id, datos);
  }

  borrar(id: number): Observable<Mensaje> {
    return this.http.delete<Mensaje>(this.url + '/' + id);
  }
}

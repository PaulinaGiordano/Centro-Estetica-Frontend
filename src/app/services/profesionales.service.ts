import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Mensaje, Profesional } from '../models/modelos';

export interface DatosProfesional {
  nombre: string;
  apellido: string;
  imagen: string | null;
  idEspecialidad: number;
}

@Injectable({ providedIn: 'root' })
export class ProfesionalesService {
  private url = environment.apiUrl + '/profesionales';

  constructor(private http: HttpClient) {}

  listar(): Observable<Profesional[]> {
    return this.http.get<Profesional[]>(this.url);
  }

  obtener(id: number): Observable<Profesional> {
    return this.http.get<Profesional>(this.url + '/' + id);
  }

  porTratamiento(idTratamiento: number): Observable<Profesional[]> {
    return this.http.get<Profesional[]>(this.url + '/tratamiento/' + idTratamiento);
  }

  crear(datos: DatosProfesional): Observable<Mensaje> {
    return this.http.post<Mensaje>(this.url, datos);
  }

  modificar(id: number, datos: DatosProfesional): Observable<Mensaje> {
    return this.http.put<Mensaje>(this.url + '/' + id, datos);
  }

  borrar(id: number): Observable<Mensaje> {
    return this.http.delete<Mensaje>(this.url + '/' + id);
  }
}

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { DiaSemana, Horario, Mensaje } from '../models/modelos';

export interface DatosHorario {
  idProfesional: number;
  dia_semana: DiaSemana;
  hora_inicio: string;
  hora_fin: string;
}

@Injectable({ providedIn: 'root' })
export class HorariosService {
  private url = environment.apiUrl + '/horarios';

  constructor(private http: HttpClient) {}

  porProfesional(idProfesional: number): Observable<Horario[]> {
    return this.http.get<Horario[]>(this.url + '/profesional/' + idProfesional);
  }

  crear(datos: DatosHorario): Observable<Mensaje> {
    return this.http.post<Mensaje>(this.url, datos);
  }

  modificar(id: number, datos: DatosHorario): Observable<Mensaje> {
    return this.http.put<Mensaje>(this.url + '/' + id, datos);
  }

  borrar(id: number): Observable<Mensaje> {
    return this.http.delete<Mensaje>(this.url + '/' + id);
  }
}
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { EstadoTurno, Mensaje, TurnoAdmin, TurnoCliente } from '../models/modelos';

export interface NuevoTurno {
  idTratamiento: number;
  idProfesional: number;
  fecha: string;
  hora: string;
  observaciones: string;
}

@Injectable({ providedIn: 'root' })
export class TurnosService {
  private url = environment.apiUrl + '/turnos';

  constructor(private http: HttpClient) {}

  // ----- Cliente -----

  misTurnos(): Observable<TurnoCliente[]> {
    return this.http.get<TurnoCliente[]>(this.url + '/mios');
  }

  reservar(datos: NuevoTurno): Observable<Mensaje> {
    return this.http.post<Mensaje>(this.url, datos);
  }

  cancelar(id: number): Observable<Mensaje> {
    return this.http.put<Mensaje>(this.url + '/mios/' + id + '/cancelar', {});
  }

  reprogramar(id: number, fecha: string, hora: string): Observable<Mensaje> {
    return this.http.put<Mensaje>(this.url + '/mios/' + id + '/reprogramar', { fecha, hora });
  }

  horariosDisponibles(idProfesional: number, fecha: string): Observable<string[]> {
    return this.http.get<string[]>(
      environment.apiUrl + '/profesionales/' + idProfesional + '/horarios/' + fecha,
    );
  }

  // ----- Admin -----

  listar(estado: string, fecha: string): Observable<TurnoAdmin[]> {
    const params: Record<string, string> = {};
    if (estado) {
      params['estado'] = estado;
    }
    if (fecha) {
      params['fecha'] = fecha;
    }
    return this.http.get<TurnoAdmin[]>(this.url, { params });
  }

  cambiarEstado(id: number, estado: EstadoTurno): Observable<Mensaje> {
    return this.http.put<Mensaje>(this.url + '/' + id, { estado });
  }

  borrar(id: number): Observable<Mensaje> {
    return this.http.delete<Mensaje>(this.url + '/' + id);
  }
}

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Especialidad } from '../models/modelos';

@Injectable({ providedIn: 'root' })
export class EspecialidadesService {
  private url = environment.apiUrl + '/especialidades';

  constructor(private http: HttpClient) {}

  listar(): Observable<Especialidad[]> {
    return this.http.get<Especialidad[]>(this.url);
  }
}

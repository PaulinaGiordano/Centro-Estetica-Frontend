import { Component, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { TurnosService } from '../../services/turnos.service';
import { EstadoTurno, TurnoAdmin } from '../../models/modelos';

@Component({
  selector: 'app-turnos-admin',
  imports: [DatePipe],
  templateUrl: './turnos.html',
  styleUrl: './turnos.css',
})
export class TurnosAdmin {
  turnos = signal<TurnoAdmin[]>([]);
  filtroEstado = '';
  filtroFecha = '';

  constructor(private turnosService: TurnosService) {
    this.cargar();
  }

  cargar() {
    this.turnosService
      .listar(this.filtroEstado, this.filtroFecha)
      .subscribe((datos) => this.turnos.set(datos));
  }

  filtrar(estado: string, fecha: string) {
    this.filtroEstado = estado;
    this.filtroFecha = fecha;
    this.cargar();
  }

  limpiar() {
    this.filtroEstado = '';
    this.filtroFecha = '';
    this.cargar();
  }

  borrar(id: number) {
    this.turnosService.borrar(id).subscribe(() => this.cargar());
  }

  cambiarEstado(id: number, estado: string) {
    this.turnosService.cambiarEstado(id, estado as EstadoTurno).subscribe(() => this.cargar());
  }
}

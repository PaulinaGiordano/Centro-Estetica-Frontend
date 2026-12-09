import { Component, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TurnosService } from '../services/turnos.service';
import { TurnoCliente } from '../models/modelos';

@Component({
  selector: 'app-mis-turnos',
  imports: [DatePipe, RouterLink],
  templateUrl: './mis-turnos.html',
  styleUrl: './mis-turnos.css',
})
export class MisTurnos {
  turnos = signal<TurnoCliente[]>([]);
  error = signal('');
  mensaje = signal('');
  reprogramando = signal<TurnoCliente | null>(null);
  horas = signal<string[]>([]);
  hoy = new Date().toLocaleDateString('en-CA');

  constructor(private turnosService: TurnosService) {
    this.cargar();
  }

  cargar() {
    this.turnosService.misTurnos().subscribe((datos) => this.turnos.set(datos));
  }

  cancelar(id: number) {
    this.turnosService.cancelar(id).subscribe({
      next: () => {
        this.error.set('');
        this.mensaje.set('');
        this.cargar();
      },
      error: (e) => this.error.set(e.error?.mensaje || 'No se pudo cancelar el turno'),
    });
  }

  abrirReprogramar(turno: TurnoCliente) {
    this.reprogramando.set(turno);
    this.horas.set([]);
    this.error.set('');
    this.mensaje.set('');
  }

  cerrarReprogramar() {
    this.reprogramando.set(null);
    this.horas.set([]);
  }

  cargarHoras(idProfesional: number, fecha: string) {
    if (!fecha) {
      this.horas.set([]);
      return;
    }

    this.turnosService
      .horariosDisponibles(idProfesional, fecha)
      .subscribe((datos) => this.horas.set(datos));
  }

  confirmarReprogramar(id: number, fecha: string, hora: string) {
    this.turnosService.reprogramar(id, fecha, hora).subscribe({
      next: () => {
        this.cerrarReprogramar();
        this.error.set('');
        this.mensaje.set('Tu turno quedó reprogramado.');
        this.cargar();
      },
      error: (e) => this.error.set(e.error?.mensaje || 'No se pudo reprogramar el turno'),
    });
  }
}

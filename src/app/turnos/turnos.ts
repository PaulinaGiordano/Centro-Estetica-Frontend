import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TurnosService } from '../services/turnos.service';
import { TratamientosService } from '../services/tratamientos.service';
import { ProfesionalesService } from '../services/profesionales.service';
import { Profesional, Tratamiento, Usuario } from '../models/modelos';

@Component({
  selector: 'app-turnos',
  imports: [FormsModule, RouterLink],
  templateUrl: './turnos.html',
  styleUrl: './turnos.css',
})
export class Turnos {
  tratamientos = signal<Tratamiento[]>([]);
  profesionales = signal<Profesional[]>([]);
  horas = signal<string[]>([]);
  mensaje = signal('');
  error = signal('');
  hoy = new Date().toLocaleDateString('en-CA');
  usuario: Usuario | null = JSON.parse(localStorage.getItem('usuario') || 'null');

  tratamientoElegido = signal(0);
  profesionalElegido = signal(0);
  especialidadDelProfesional = signal(0);
  nombreProfesional = signal('');

  tratamientosVisibles = computed(() => {
    const idEsp = this.especialidadDelProfesional();
    if (!idEsp) {
      return this.tratamientos();
    }
    return this.tratamientos().filter((t) => t.idEspecialidad === idEsp);
  });

  constructor(
    private turnosService: TurnosService,
    private profesionalesService: ProfesionalesService,
    tratamientosService: TratamientosService,
    ruta: ActivatedRoute,
  ) {
    const idTratamiento = Number(ruta.snapshot.queryParamMap.get('tratamiento')) || 0;
    const idProfesional = Number(ruta.snapshot.queryParamMap.get('profesional')) || 0;

    tratamientosService.listar().subscribe((datos) => {
      this.tratamientos.set(datos);
      if (idTratamiento) {
        this.cargarProfesionales(idTratamiento);
      }
      this.elegirTratamientoSiHayUnoSolo();
    });

    if (idProfesional) {
      this.profesionalElegido.set(idProfesional);
      this.profesionalesService.obtener(idProfesional).subscribe((p) => {
        this.especialidadDelProfesional.set(p.idEspecialidad);
        this.nombreProfesional.set(p.nombre + ' ' + p.apellido);
        this.elegirTratamientoSiHayUnoSolo();
      });
    }
  }

  elegirTratamientoSiHayUnoSolo() {
    if (!this.especialidadDelProfesional() || this.tratamientoElegido()) {
      return;
    }
    const opciones = this.tratamientosVisibles();
    if (opciones.length === 1) {
      this.cargarProfesionales(opciones[0].idTratamiento);
    }
  }

  cargarProfesionales(idTratamiento: number) {
    this.tratamientoElegido.set(idTratamiento);
    this.horas.set([]);

    if (!idTratamiento) {
      this.profesionales.set([]);
      return;
    }

    this.profesionalesService
      .porTratamiento(idTratamiento)
      .subscribe((datos) => this.profesionales.set(datos));
  }

  cargarHoras(idProfesional: number, fecha: string) {
    this.profesionalElegido.set(idProfesional);

    if (!idProfesional || !fecha) {
      this.horas.set([]);
      return;
    }

    this.turnosService
      .horariosDisponibles(idProfesional, fecha)
      .subscribe((datos) => this.horas.set(datos));
  }

  reservar(
    idTratamiento: number,
    idProfesional: number,
    fecha: string,
    hora: string,
    observaciones: string,
  ) {
    this.turnosService
      .reservar({
        idTratamiento: Number(idTratamiento),
        idProfesional: Number(idProfesional),
        fecha,
        hora,
        observaciones,
      })
      .subscribe({
        next: () => {
          this.mensaje.set('Tu turno quedó reservado. Te esperamos.');
          this.error.set('');
        },
        error: (e) => {
          this.error.set(e.error?.mensaje || 'No se pudo reservar el turno. Revisá los datos.');
          this.mensaje.set('');
        },
      });
  }
}

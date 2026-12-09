import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { HorariosService, DatosHorario } from '../../services/horarios.service';
import { ProfesionalesService } from '../../services/profesionales.service';
import { DiaSemana, Horario, Profesional } from '../../models/modelos';

@Component({
  selector: 'app-horarios-admin',
  imports: [FormsModule, RouterLink],
  templateUrl: './horarios.html',
  styleUrl: './horarios.css',
})
export class HorariosAdmin {
  idProfesional = 0;
  profesional = signal<Profesional | null>(null);
  horarios = signal<Horario[]>([]);
  editando = signal<Horario | null>(null);
  error = signal('');
  dias: DiaSemana[] = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];

  constructor(
    private horariosService: HorariosService,
    profesionalesService: ProfesionalesService,
    ruta: ActivatedRoute,
  ) {
    this.idProfesional = Number(ruta.snapshot.params['id']);

    profesionalesService
      .obtener(this.idProfesional)
      .subscribe((datos) => this.profesional.set(datos));

    this.cargar();
  }

  cargar() {
    this.horariosService
      .porProfesional(this.idProfesional)
      .subscribe((datos) => this.horarios.set(datos));
  }

  editar(horario: Horario) {
    this.editando.set(horario);
    this.error.set('');
  }

  cancelar(formulario: HTMLFormElement) {
    this.editando.set(null);
    this.error.set('');
    formulario.reset();
  }

  guardar(dia: string, inicio: string, fin: string, formulario: HTMLFormElement) {
    const datos: DatosHorario = {
      idProfesional: this.idProfesional,
      dia_semana: dia as DiaSemana,
      hora_inicio: inicio,
      hora_fin: fin,
    };

    const actual = this.editando();
    const pedido = actual
      ? this.horariosService.modificar(actual.idHorario, datos)
      : this.horariosService.crear(datos);

    pedido.subscribe({
      next: () => {
        this.editando.set(null);
        this.error.set('');
        formulario.reset();
        this.cargar();
      },
      error: (e) => this.error.set(e.error?.mensaje || 'No se pudo guardar el horario'),
    });
  }

  borrar(id: number) {
    this.horariosService.borrar(id).subscribe(() => this.cargar());
  }
}

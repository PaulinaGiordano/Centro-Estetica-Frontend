import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { ProfesionalesService, DatosProfesional } from '../../services/profesionales.service';
import { EspecialidadesService } from '../../services/especialidades.service';
import { Especialidad, Profesional } from '../../models/modelos';

@Component({
  selector: 'app-profesional-form',
  imports: [FormsModule, RouterLink],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class ProfesionalForm {
  especialidades = signal<Especialidad[]>([]);
  profesional = signal<Partial<Profesional>>({
    nombre: '',
    apellido: '',
    imagen: '',
    idEspecialidad: 0,
  });
  id = 0;
  error = signal('');

  constructor(
    private profesionalesService: ProfesionalesService,
    especialidadesService: EspecialidadesService,
    private router: Router,
    ruta: ActivatedRoute,
  ) {
    especialidadesService.listar().subscribe((datos) => this.especialidades.set(datos));

    this.id = Number(ruta.snapshot.params['id']) || 0;

    if (this.id) {
      this.profesionalesService.obtener(this.id).subscribe((datos) => this.profesional.set(datos));
    }
  }

  guardar(nombre: string, apellido: string, imagen: string, idEspecialidad: string) {
    const datos: DatosProfesional = {
      nombre,
      apellido,
      imagen: imagen || null,
      idEspecialidad: Number(idEspecialidad),
    };

    const pedido = this.id
      ? this.profesionalesService.modificar(this.id, datos)
      : this.profesionalesService.crear(datos);

    pedido.subscribe({
      next: () => this.router.navigate(['/admin/profesionales']),
      error: (e) => this.error.set(e.error?.mensaje || 'No se pudo guardar'),
    });
  }
}

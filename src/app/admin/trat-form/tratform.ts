import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { TratamientosService, DatosTratamiento } from '../../services/tratamientos.service';
import { EspecialidadesService } from '../../services/especialidades.service';
import { Especialidad, Tratamiento } from '../../models/modelos';

@Component({
  selector: 'app-tratamiento-form',
  imports: [FormsModule, RouterLink],
  templateUrl: './tratform.html',
  styleUrl: './tratform.css',
})
export class TratamientoForm {
  especialidades = signal<Especialidad[]>([]);
  tratamiento = signal<Partial<Tratamiento>>({
    nombre: '',
    descripcion: '',
    duracion: 0,
    idEspecialidad: 0,
  });
  id = 0;
  error = signal('');

  constructor(
    private tratamientosService: TratamientosService,
    especialidadesService: EspecialidadesService,
    private router: Router,
    ruta: ActivatedRoute,
  ) {
    especialidadesService.listar().subscribe((datos) => this.especialidades.set(datos));

    this.id = Number(ruta.snapshot.params['id']) || 0;

    if (this.id) {
      this.tratamientosService.obtener(this.id).subscribe((datos) => this.tratamiento.set(datos));
    }
  }

  guardar(nombre: string, descripcion: string, duracion: number, idEspecialidad: number) {
    const datos: DatosTratamiento = {
      nombre,
      descripcion,
      duracion: Number(duracion),
      idEspecialidad: Number(idEspecialidad),
    };

    const pedido = this.id
      ? this.tratamientosService.modificar(this.id, datos)
      : this.tratamientosService.crear(datos);

    pedido.subscribe({
      next: () => this.router.navigate(['/admin/tratamientos']),
      error: (e) => this.error.set(e.error?.mensaje || 'No se pudo guardar'),
    });
  }
}

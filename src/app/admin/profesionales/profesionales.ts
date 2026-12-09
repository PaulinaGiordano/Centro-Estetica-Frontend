import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProfesionalesService } from '../../services/profesionales.service';
import { Profesional } from '../../models/modelos';

@Component({
  selector: 'app-profesionales-admin',
  imports: [RouterLink],
  templateUrl: './profesionales.html',
  styleUrl: './profesionales.css',
})
export class ProfesionalesAdmin {
  profesionales = signal<Profesional[]>([]);

  constructor(private profesionalesService: ProfesionalesService) {
    this.cargar();
  }

  cargar() {
    this.profesionalesService.listar().subscribe((datos) => this.profesionales.set(datos));
  }

  borrar(id: number) {
    this.profesionalesService.borrar(id).subscribe(() => this.cargar());
  }
}

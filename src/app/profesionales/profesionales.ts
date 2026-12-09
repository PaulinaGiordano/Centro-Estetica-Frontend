import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProfesionalesService } from '../services/profesionales.service';
import { Profesional } from '../models/modelos';
import { TarjetaProfesional } from './tarjeta-profesional/tarjeta-profesional';

@Component({
  selector: 'app-profesionales',
  imports: [TarjetaProfesional, RouterLink],
  templateUrl: './profesionales.html',
  styleUrl: './profesionales.css',
})
export class Profesionales {
  titulo = 'Nuestros profesionales';
  profesionales = signal<Profesional[]>([]);
  seleccionado = signal<Profesional | null>(null);

  constructor(profesionalesService: ProfesionalesService) {
    profesionalesService.listar().subscribe((datos) => this.profesionales.set(datos));
  }

  verDetalle(profesional: Profesional) {
    this.seleccionado.set(profesional);
  }

  cerrarDetalle() {
    this.seleccionado.set(null);
  }
}

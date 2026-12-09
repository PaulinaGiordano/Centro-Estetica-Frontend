import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TratamientosService } from '../services/tratamientos.service';
import { Tratamiento } from '../models/modelos';
import { TarjetaTratamiento } from './tarjeta-tratamiento/tarjeta-tratamiento';

@Component({
  selector: 'app-tratamientos',
  imports: [TarjetaTratamiento, RouterLink],
  templateUrl: './tratamientos.html',
  styleUrl: './tratamientos.css',
})
export class Tratamientos {
  titulo = 'Nuestros Tratamientos';
  tratamientos = signal<Tratamiento[]>([]);
  seleccionado = signal<Tratamiento | null>(null);

  constructor(tratamientosService: TratamientosService) {
    tratamientosService.listar().subscribe((datos) => this.tratamientos.set(datos));
  }

  verDetalle(tratamiento: Tratamiento) {
    this.seleccionado.set(tratamiento);
  }

  cerrarDetalle() {
    this.seleccionado.set(null);
  }
}

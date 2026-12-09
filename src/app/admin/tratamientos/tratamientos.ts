import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TratamientosService } from '../../services/tratamientos.service';
import { Tratamiento } from '../../models/modelos';

@Component({
  selector: 'app-tratamientos-admin',
  imports: [RouterLink],
  templateUrl: './tratamientos.html',
  styleUrl: './tratamientos.css',
})
export class TratamientosAdmin {
  tratamientos = signal<Tratamiento[]>([]);

  constructor(private tratamientosService: TratamientosService) {
    this.cargar();
  }

  cargar() {
    this.tratamientosService.listar().subscribe((datos) => this.tratamientos.set(datos));
  }

  borrar(id: number) {
    this.tratamientosService.borrar(id).subscribe(() => this.cargar());
  }
}

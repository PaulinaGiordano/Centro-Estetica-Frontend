import { Component, input, output } from '@angular/core';
import { Profesional } from '../../models/modelos';

@Component({
  selector: 'app-tarjeta-profesional',
  templateUrl: './tarjeta-profesional.html',
  styleUrl: './tarjeta-profesional.css'
})
export class TarjetaProfesional {
  profesional = input.required<Profesional>();
  seleccionar = output<Profesional>();
}
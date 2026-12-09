import { Component, input, output } from '@angular/core';
import { Tratamiento } from '../../models/modelos';

@Component({
  selector: 'app-tarjeta-tratamiento',
  templateUrl: './tarjeta-tratamiento.html',
  styleUrl: './tarjeta-tratamiento.css',
})
export class TarjetaTratamiento {
  tratamiento = input.required<Tratamiento>();
  seleccionar = output<Tratamiento>();
}

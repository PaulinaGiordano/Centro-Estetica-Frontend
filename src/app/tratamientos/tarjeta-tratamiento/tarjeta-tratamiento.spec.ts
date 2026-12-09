import { TestBed } from '@angular/core/testing';
import { TarjetaTratamiento } from './tarjeta-tratamiento';
import { Tratamiento } from '../../models/modelos';

describe('TarjetaTratamiento', () => {
  const tratamientoDePrueba: Tratamiento = {
    idTratamiento: 1,
    nombre: 'Limpieza facial',
    descripcion: 'Limpieza profunda de cutis',
    duracion: 60,
    idEspecialidad: 1
  };

  it('muestra el nombre y la duración que recibe por input', async () => {
    const fixture = TestBed.createComponent(TarjetaTratamiento);
    fixture.componentRef.setInput('tratamiento', tratamientoDePrueba);
    await fixture.whenStable();
    const html = fixture.nativeElement as HTMLElement;

    expect(html.querySelector('.card-title')?.textContent).toContain('Limpieza facial');
    expect(html.querySelector('.duracion')?.textContent).toContain('60 min');
  });

  it('al hacer clic emite el tratamiento por el output', async () => {
    const fixture = TestBed.createComponent(TarjetaTratamiento);
    fixture.componentRef.setInput('tratamiento', tratamientoDePrueba);
    await fixture.whenStable();

    let recibido: Tratamiento | null = null;
    fixture.componentInstance.seleccionar.subscribe(t => (recibido = t));

    (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('.card')!.click();

    expect(recibido).toEqual(tratamientoDePrueba);
  });
});
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { AuthService } from './services/auth.service';
import { Usuario } from './models/modelos';

describe('App (barra de navegación)', () => {
  // En vez del AuthService real usamos uno "de mentira",
  // así el test no depende del localStorage ni del back.
  let usuarioFalso: Usuario | null = null;

  beforeEach(async () => {
    usuarioFalso = null;

    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideRouter([]),
        {
          provide: AuthService,
          useValue: { usuario: () => usuarioFalso, salir: () => {} },
        },
      ],
    }).compileComponents();
  });

  it('se crea la app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('sin sesión muestra el botón "Iniciar sesión"', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const html = fixture.nativeElement as HTMLElement;

    expect(html.textContent).toContain('Iniciar sesión');
  });

  it('con un cliente logueado muestra "Mis turnos"', async () => {
    usuarioFalso = { rol: 'cliente', nombre: 'Ana' };

    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const html = fixture.nativeElement as HTMLElement;

    expect(html.textContent).toContain('Mis turnos');
    expect(html.textContent).not.toContain('Iniciar sesión');
  });
});

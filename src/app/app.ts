import { Component, signal } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
  imports: [RouterOutlet, RouterLink],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('centro-estetica-angular');

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  get usuario() {
    return this.authService.usuario();
  }

  salir() {
    this.authService.salir();
    this.router.navigate(['/']);
  }
}

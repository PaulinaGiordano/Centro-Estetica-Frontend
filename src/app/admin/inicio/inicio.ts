import { Component } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-inicio-admin',
  imports: [RouterLink],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class InicioAdmin {
  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  salir() {
    this.authService.salir();
    this.router.navigate(['/login']);
  }
}

import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  error = signal('');

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  entrar(email: string, contra: string) {
    this.authService.login(email, contra).subscribe({
      next: (respuesta) => {
        if (respuesta.usuario.rol === 'admin') {
          this.router.navigate(['/admin']);
        } else {
          this.router.navigate(['/mis-turnos']);
        }
      },
      error: (e) => this.error.set(e.error?.mensaje || 'Email o contraseña incorrectos'),
    });
  }
}

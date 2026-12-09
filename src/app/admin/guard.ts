import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const adminGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.tieneRol('admin')) {
    return true;
  }

  router.navigate(['/login']);
  return false;
};

export const clienteGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.tieneRol('cliente')) {
    return true;
  }

  router.navigate(['/login']);
  return false;
};

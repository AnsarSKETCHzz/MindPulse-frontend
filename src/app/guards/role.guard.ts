import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class RoleGuard implements CanActivate {
  constructor(private router: Router) {}
  canActivate(): boolean {
    const user = JSON.parse(localStorage.getItem('mp_user') || '{}');
    if (user.role === 'admin' || user.role === 'coach') return true;
    this.router.navigate(['/dashboard']);
    return false;
  }
}

import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home-header',
  imports: [],
  templateUrl: './home-header.html',
  styleUrl: './home-header.scss',
})
export class HomeHeader {
  @Input() nombreComunidad: string = 'Mi comunidad';
  @Input() nombreInstitucion: string = 'Mi institución';
  @Input() nombreUsuario: string = 'Estudiante';

  constructor(private router: Router) {}

  irANotificaciones(): void {
    this.router.navigate(['/notificaciones']);
  }

  cerrarSesion(): void {
    localStorage.removeItem('token');
    this.router.navigate(['/auth/login']);
  }
}

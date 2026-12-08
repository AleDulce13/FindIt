import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin-access',
  imports: [RouterLink],
  templateUrl: './admin-access.html',
  styleUrl: './admin-access.scss',
})
export class AdminAccess {

  private router = inject(Router);

  entrarAdministrador(): void {

  this.router.navigate(['/login'], {
    queryParams: {
      tipo: 'admin'
    }
  });

}
}

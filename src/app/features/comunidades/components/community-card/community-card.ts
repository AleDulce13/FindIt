import { Component, inject, Input } from '@angular/core';
import { Comunidad } from '../../models/comunidad';
import { Router, RouterLink } from '@angular/router';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-community-card',
  standalone: true,
  imports: [RouterLink, DecimalPipe],
  templateUrl: './community-card.html',
  styleUrl: './community-card.scss',
})
export class CommunityCard {
  
   @Input({ required: true }) comunidad!: Comunidad;

   private router = inject(Router);

  entrarComunidad(): void {

    this.router.navigate(['/login'], {
      queryParams: {
        tipo: 'alumno',
        comunidadId: this.comunidad.id
      }
    });

  }

}

import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommunitiesHeader } from '../../components/communities-header/communities-header';
import { AdminAccess } from '../../components/admin-access/admin-access';
import { CommunityCard } from '../../components/community-card/community-card';
import { ComunidadesService } from '../../services/comunidades';
import { Comunidad } from '../../models/comunidad';
import { timeout } from 'rxjs';

@Component({
  selector: 'app-comunidades-page',
  imports: [RouterLink, CommunitiesHeader,CommunityCard, AdminAccess],
  templateUrl: './comunidades-page.html',
  styleUrl: './comunidades-page.scss',
})
export class ComunidadesPage implements OnInit {

  private servicio = inject(ComunidadesService);
  private cdr = inject(ChangeDetectorRef);

  comunidades: Comunidad[] = [];
  cargando = true;
  error = false;

  ngOnInit(): void {
    this.cargarComunidades();
  }

  cargarComunidades(): void {
    this.cargando = true;
    this.error = false;

    this.servicio.obtenerComunidades()
      .pipe(timeout(30000))
      .subscribe({

        next: (respuesta) => {

          console.log('Comunidades recibidas:', respuesta);

          this.comunidades = respuesta;
          this.cargando = false;

          // Actualizar la vista
          this.cdr.detectChanges();

          console.log('¿Está cargando?', this.cargando);
          console.log('Cantidad de comunidades:', this.comunidades.length);
        },

        error: (err) => {

          console.error('Error al cargar comunidades:', err);

          this.error = true;
          this.cargando = false;

          this.cdr.detectChanges();
        }

      });
  }
}
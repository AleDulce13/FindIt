import { Component, inject, OnInit } from '@angular/core';
import { ReportesService } from '../../services/reportes.service';
import { Router, RouterLink, RouterModule } from '@angular/router';
import { Reporte } from '../../models/reporte.models';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HomeHeader } from '../../components/home-header/home-header';
import { ReportCard } from '../../components/report-card/report-card';

@Component({
  selector: 'app-home',
  imports: [CommonModule,
  FormsModule,
  RouterModule,
  HomeHeader,
  ReportCard],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {

  private reportesService = inject(ReportesService);
  private router = inject(Router);

  // INFORMACIÓN DEL ALUMNO
  nombreComunidad: string = 'Mi comunidad';
  nombreInstitucion: string = 'Mi institución';
  nombreUsuario: string = 'Estudiante';

  // REPORTES
  reportes: Reporte[] = [];
  reportesFiltrados: Reporte[] = [];

  // FILTROS
  busqueda = '';
  filtroSeleccionado: 'Todos' | 'Perdido' | 'Encontrado' = 'Todos';

  // ESTADOS
  cargando = false;
  error = '';

  ngOnInit(): void {

  const nombreGuardado = localStorage.getItem('nombreUsuario');

  console.log('Nombre recuperado en Home:', nombreGuardado);

  this.nombreUsuario = nombreGuardado || 'Estudiante';

  console.log('Nombre enviado al header:', this.nombreUsuario);

  this.cargarReportes();

}

  // CONSULTAR REPORTES
  cargarReportes(): void {

  this.cargando = true;
  this.error = '';

  this.reportesService.obtenerReportes().subscribe({

    next: respuesta => {

      console.log('Respuesta de la API:', respuesta);

      // COMPROBAR RESPUESTA
      if (!Array.isArray(respuesta)) {
        console.error('La respuesta no es un arreglo.');
        this.error = 'El formato de los reportes no es válido.';
        this.cargando = false;
        return;
      }

      // GUARDAR REPORTES
      this.reportes = respuesta;

      console.log('Cantidad de reportes recibidos:', this.reportes.length);

      // APLICAR FILTROS
      this.aplicarFiltros();

      console.log('Reportes filtrados:', this.reportesFiltrados);

      this.cargando = false;

    },

    error: err => {

      console.error('Error al cargar reportes:', err);

      this.cargando = false;

      if (err.status === 401 || err.status === 403) {
        this.error = 'Tu sesión ha expirado. Inicia sesión nuevamente.';
      } else {
        this.error = 'No fue posible cargar los reportes.';
      }

    }

  });

}

  // CAMBIAR FILTRO
  cambiarFiltro(
    filtro: 'Todos' | 'Perdido' | 'Encontrado'
  ): void {

    this.filtroSeleccionado = filtro;

    this.aplicarFiltros();

  }

  // BUSCAR Y FILTRAR
  
aplicarFiltros(): void {

  let resultado = [...this.reportes];

  // FILTRAR POR TIPO
  if (this.filtroSeleccionado !== 'Todos') {

    resultado = resultado.filter(reporte => {

      if (this.filtroSeleccionado === 'Perdido') {
        return reporte.tipo === 1;
      }

      if (this.filtroSeleccionado === 'Encontrado') {
        return reporte.tipo === 2;
      }

      return true;

    });

  }

  // FILTRAR POR TEXTO
  if (this.busqueda.trim()) {

    const texto = this.busqueda.toLowerCase().trim();

    resultado = resultado.filter(reporte =>

      (reporte.titulo || '').toLowerCase().includes(texto) ||

      (reporte.descripcion || '').toLowerCase().includes(texto) ||

      (reporte.lugar || '').toLowerCase().includes(texto)

    );

  }

  this.reportesFiltrados = resultado;

}

  // VER DETALLES DEL REPORTE
  verDetalles(id: number): void {

    this.router.navigate(['/reporte', id]);

  }

  // CREAR REPORTE
  crearReporte(): void {

    this.router.navigate(['/crear-reporte']);

  }

  // MIS REPORTES
  irAMisReportes(): void {

    this.router.navigate(['/mis-reportes']);

  }

  // NOTIFICACIONES
  irANotificaciones(): void {

    this.router.navigate(['/notificaciones']);

  }

  // CERRAR SESIÓN
  cerrarSesion(): void {

    localStorage.removeItem('token');

    this.router.navigate(['/auth/login']);

  }

}

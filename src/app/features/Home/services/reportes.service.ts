import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Reporte } from '../models/reporte.models';

@Injectable({
  providedIn: 'root'
})
export class ReportesService {

  private http = inject(HttpClient);

  private apiUrl = 'https://api-findit.onrender.com/api/Reportes';

  obtenerReportes(): Observable<Reporte[]> {

    const token = localStorage.getItem('token');

    return this.http.get<Reporte[]>(
      this.apiUrl,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );
  }
}

import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Comunidad } from '../models/comunidad';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ComunidadesService {
    
    private http = inject(HttpClient);

  private apiUrl =
    'https://api-findit.onrender.com/api/Comunidades';

  obtenerComunidades(): Observable<Comunidad[]> {
    return this.http.get<Comunidad[]>(this.apiUrl);
  }
}
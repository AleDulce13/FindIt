import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Usuario } from '../models/usuario';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  private http = inject(HttpClient);

  
  private apiUrl = 'https://api-findit.onrender.com/api/Auth/login';

  login(usuario: Usuario): Observable<any> {
    return this.http.post(this.apiUrl, usuario);
  }
}

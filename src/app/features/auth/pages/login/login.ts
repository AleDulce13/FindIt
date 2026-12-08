import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  // TIPO DE USUARIO
  tipoUsuario: 'alumno' | 'admin' = 'alumno';

  // COMUNIDAD SELECCIONADA
  comunidadId: number | null = null;

  // DATOS DEL FORMULARIO
  email = '';
  password = '';

  // ESTADOS
  mostrarPassword = false;
  cargando = false;
  error = '';

  constructor() {

    this.route.queryParamMap.subscribe(params => {

      const tipo = params.get('tipo');

      this.tipoUsuario =
        tipo === 'admin' ? 'admin' : 'alumno';

      const id = params.get('comunidadId');

      this.comunidadId = id ? Number(id) : null;

      if (
        this.tipoUsuario === 'alumno' &&
        (!this.comunidadId || this.comunidadId <= 0)
      ) {
        this.error = 'Primero debes seleccionar una comunidad.';
      } else {
        this.error = '';
      }

    });

  }

  // CAMBIAR TIPO DE USUARIO
  seleccionarTipo(tipo: 'alumno' | 'admin'): void {

    this.tipoUsuario = tipo;
    this.error = '';

    if (tipo === 'admin') {

      this.router.navigate([], {
        relativeTo: this.route,
        queryParams: {
          tipo: 'admin',
          comunidadId: null
        },
        queryParamsHandling: 'merge'
      });

    } else {

      this.router.navigate([], {
        relativeTo: this.route,
        queryParams: {
          tipo: 'alumno'
        },
        queryParamsHandling: 'merge'
      });

      if (!this.comunidadId) {
        this.error = 'Primero debes seleccionar una comunidad.';
      }

    }

  }

  // MOSTRAR U OCULTAR CONTRASEÑA
  cambiarVisibilidadPassword(): void {

    this.mostrarPassword = !this.mostrarPassword;

  }

  // INICIAR SESIÓN
  iniciarSesion(): void {

    this.error = '';

    if (!this.email.trim() || !this.password) {

      this.error = 'Completa todos los campos.';
      return;

    }

    if (
      this.tipoUsuario === 'alumno' &&
      (!this.comunidadId || this.comunidadId <= 0)
    ) {

      this.error = 'Debes seleccionar una comunidad.';
      return;

    }

    this.cargando = true;

    // CONSTRUIR EL JSON SEGÚN EL TIPO DE USUARIO
    const datos = this.tipoUsuario === 'alumno'
      ? {
          email: this.email.trim(),
          password: this.password,
          comunidadId: this.comunidadId!
        }
      : {
          email: this.email.trim(),
          password: this.password
        };

    this.authService.login(datos).subscribe({

      next: respuesta => {

        this.cargando = false;

        if (!respuesta.token || !respuesta.rol) {

          this.error = 'La respuesta de autenticación no es válida.';
          return;

        }

        // GUARDAR TOKEN
        localStorage.setItem('token', respuesta.token);

        // OBTENER EL ROL REAL DEVUELTO POR LA API
        const rol = respuesta.rol.toLowerCase();

        if (rol === 'alumno') {

          if (this.tipoUsuario !== 'alumno') {
            localStorage.removeItem('token');
            this.error = 'Esta cuenta no corresponde a un administrador.';
            return;
          }

          this.router.navigate(['/inicio-alumno']);

        } else if (
          rol === 'administradoruniversidad' ||
          rol === 'administradorsistema'
        ) {

          if (this.tipoUsuario !== 'admin') {
            localStorage.removeItem('token');
            this.error = 'Esta cuenta no corresponde a un alumno.';
            return;
          }

          this.router.navigate(['/admin']);

        } else {

          localStorage.removeItem('token');
          this.error = 'El rol de usuario no está reconocido.';

        }

      },

      error: err => {

        this.cargando = false;

        this.error =
          err.error?.mensaje ||
          'Correo o contraseña incorrectos. Intenta nuevamente.';

      }

    });

  }

  // IR AL REGISTRO
  irARegistro(): void {

    if (this.tipoUsuario === 'alumno') {

      if (!this.comunidadId) {

        this.error = 'Selecciona una comunidad antes de registrarte.';
        return;

      }

      this.router.navigate(['/registro'], {
        queryParams: {
          comunidadId: this.comunidadId
        }
      });

    } else {

      this.router.navigate(['/registro-admin']);

    }

  }

  // REGRESAR A COMUNIDADES
  regresarComunidades(): void {

    this.router.navigate(['/']);

  }
}


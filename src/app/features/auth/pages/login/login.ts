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

        if (
          !respuesta.token ||
          !respuesta.rol ||
          !respuesta.nombreCompleto ||
          !respuesta.usuarioId
        ) {

          this.error = 'La respuesta de autenticación no es válida.';
          return;

        }

        // OBTENER EL ROL REAL
        const rol = respuesta.rol.toLowerCase();

        // VALIDAR TIPO DE CUENTA
        if (
          rol === 'alumno' &&
          this.tipoUsuario !== 'alumno'
        ) {

          this.error = 'Esta cuenta no corresponde a un administrador.';
          return;

        }

        if (
          (
            rol === 'administradoruniversidad' ||
            rol === 'administradorsistema'
          ) &&
          this.tipoUsuario !== 'admin'
        ) {

          this.error = 'Esta cuenta no corresponde a un alumno.';
          return;

        }

        if (
          rol !== 'alumno' &&
          rol !== 'administradoruniversidad' &&
          rol !== 'administradorsistema'
        ) {

          this.error = 'El rol de usuario no está reconocido.';
          return;

        }

        // GUARDAR INFORMACIÓN DE LA SESIÓN
        localStorage.setItem('token', respuesta.token);
        localStorage.setItem('nombreUsuario', respuesta.nombreCompleto);
        localStorage.setItem('usuarioId', respuesta.usuarioId);
        localStorage.setItem('email', respuesta.email);
        localStorage.setItem('rol', respuesta.rol);
        localStorage.setItem(
          'comunidadId',
          String(respuesta.comunidadId ?? '')
        );

        console.log('Sesión iniciada correctamente');
        console.log('Usuario:', respuesta.nombreCompleto);
        console.log('Rol:', respuesta.rol);
        console.log('Comunidad:', respuesta.comunidadId);

        // REDIRECCIONAR SEGÚN EL ROL
        if (rol === 'alumno') {

          this.router.navigate(['/home']);

        } else {

          this.router.navigate(['/admin']);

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
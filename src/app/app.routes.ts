import { Routes } from '@angular/router';

export const routes: Routes = [
    {
    path: '',
    loadComponent: () =>
      import('./features/comunidades/pages/comunidades-page/comunidades-page')
        .then(m => m.ComunidadesPage)
    },

    {
    path: 'auth/login',
    loadComponent: () =>
      import('./features/auth/pages/login/login')
        .then(m => m.Login)
    },
  
    {
    path: 'auth/registro',
    loadComponent: () =>
        import('./features/auth/pages/registro/registro')
      .then(m => m.Registro)
    },

    {
    path: 'verificar-codigo',
    loadComponent: () =>
      import('./features/auth/pages/verificar-codigo/verificar-codigo')
        .then(m => m.VerificarCodigo)
  },

  {
    path: 'registro-admin',
    loadComponent: () =>
      import('./features/auth/pages/registro-admin/registro-admin')
        .then(m => m.RegistroAdmin)
  },

  {
  path: 'home',
  loadComponent: () =>
    import('./features/Home/pages/home/home')
      .then(m => m.Home)
},

  {
    path: '**',
    redirectTo: ''
  }
];

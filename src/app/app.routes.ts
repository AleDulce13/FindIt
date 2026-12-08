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
      import('./features/auth/pages/login-page/login-page')
        .then(m => m.LoginPage)
  },
  
  {
  path: 'auth/registro',
  loadComponent: () =>
    import('./features/auth/pages/register-page/register-page')
      .then(m => m.RegisterPage)
},

  {
    path: '**',
    redirectTo: ''
  }
];

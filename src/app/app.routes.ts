import { Routes } from '@angular/router';

export const routes: Routes = [
    {
    path: '',
    loadComponent: () =>
      import('./features/comunidades/pages/comunidades-page/comunidades-page')
        .then(m => m.ComunidadesPage)
  },

  {
    path: '**',
    redirectTo: ''
  }
];

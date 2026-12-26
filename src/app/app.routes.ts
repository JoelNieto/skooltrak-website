import { Routes } from '@angular/router';
import { Home } from './pages/home/home';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    data: { lang: 'es' },
    title: 'Skooltrak: mensajes, notas y cuentas del colegio en un solo lugar',
  },
  {
    path: 'en',
    component: Home,
    data: { lang: 'en' },
    title: 'Skooltrak: school messages, grades and accounts in one place',
  },
  { path: '**', redirectTo: '' },
];

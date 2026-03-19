import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { Productos } from './pages/productos/productos';
import { Clientes } from './pages/clientes/clientes';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: Dashboard },
  { path: 'productos', component: Productos },
  { path: 'clientes', component: Clientes },
];
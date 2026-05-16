import { Routes } from '@angular/router';
import { Login } from './features/auth/login/login';
import { Dashboard } from './features/dashboard/dashboard';
import { ListadoTareas } from './features/tareas/listado-tareas/listado-tareas';
import { CrearTarea } from './features/tareas/crear-tarea/crear-tarea';
import { EditarTarea } from './features/tareas/editar-tarea/editar-tarea';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'dashboard', component: Dashboard, canActivate: [authGuard] },
  { path: 'tareas', component: ListadoTareas, canActivate: [authGuard] },
  { path: 'tareas/crear', component: CrearTarea, canActivate: [authGuard] },
  { path: 'tareas/editar/:id', component: EditarTarea, canActivate: [authGuard] },
  { path: '**', redirectTo: 'login' }
];
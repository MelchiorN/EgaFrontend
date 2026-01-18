import { Routes } from '@angular/router';
import { Login } from './auth/login/login';
import { Register } from './auth/register/register';
import { Dashboard } from './dashboard/dashboard';
// import { Client } from './components/client/client.component';
// import { Compte } from './components/compte/compte.component';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // Auth
  { path: 'login', component: Login },
  { path: 'register', component: Register },

  // Dashboard (protégé)
  { path: 'dashboard', component: Dashboard, canActivate: [authGuard] },

  // Clients (protégé)
//   { path: 'clients', component: ClientComponent, canActivate: [AuthGuard] },

  // Comptes (protégé)
//   { path: 'comptes', component: CompteComponent, canActivate: [AuthGuard] },

  // Wildcard pour page 404
  { path: '**', redirectTo: 'login' }
];

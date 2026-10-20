import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'auth/:type',
        loadComponent: () => import('./auth/auth-page/auth-page').then(m => m.AuthPage)
    }
];

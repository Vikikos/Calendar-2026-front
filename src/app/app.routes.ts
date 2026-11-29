import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'auth/:type',
        loadComponent: () => import('./auth/auth-page/auth-page').then(m => m.AuthPage)
    },
    {
        path: 'calendar',
        loadComponent: () => import('./calendar-view/calendar-view').then(m => m.CalendarView)
    },
    {
        path: '**',
        loadComponent: () => import('./not-found-view/not-found-view').then(m => m.NotFoundView),
        title: '404 - Página no encontrada'
    }
];

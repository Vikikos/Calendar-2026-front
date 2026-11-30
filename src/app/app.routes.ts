import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./index-view/index-view').then(m => m.IndexView),
        title: 'Calendario de Adviento'
    },
    {
        path: 'auth/:type',
        loadComponent: () => import('./auth/auth-page/auth-page').then(m => m.AuthPage),
        title: 'inicio de sesion'
    },
    {
        path: 'calendar',
        loadComponent: () => import('./calendar-view/calendar-view').then(m => m.CalendarView),
        title: 'Calendario de adviento'
    },
    {
        path: '**',
        loadComponent: () => import('./not-found-view/not-found-view').then(m => m.NotFoundView),
        title: '404 - Página no encontrada'
    }
];

import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'dashboard',
        loadComponent: () => import('./dashboard/dashboard.component'),
        children: [
            { 
                path: 'change-detection',
                title: 'Change Detection',
                loadComponent: () => import('./dashboard/pages/change-detection/change-detection.component')
             },
             {
                path: 'control-flow',
                title: 'Control flow',
                loadComponent: () => import('./dashboard/pages/control-flow/control-flow.component')
             },
             {
                path: 'defer-options',
                title: 'Defer options',
                loadComponent: () => import('./dashboard/pages/defer-options/defer-options.component')
             },
             {
                path: 'defer-views',
                title: 'Defer views',
                loadComponent: () => import('./dashboard/pages/defer-views/defer-views.component')
             },
             {
                path: 'user/:id',
                title: 'User',
                loadComponent: () => import('./dashboard/pages/user/user.component')
             },
             {
                path: 'user-list',
                title: 'Users',
                loadComponent: () => import('./dashboard/pages/users/users.component')
             },
             {
                path: 'view-transitions-1',
                title: 'View transitions 1',
                loadComponent: () => import('./dashboard/pages/view-transition/view-transition1.component')
             },
             {
                path: 'view-transitions-2',
                title: 'View transitions 2',
                loadComponent: () => import('./dashboard/pages/view-transition/view-transition2.component')
             },
             {
                path: 'inputs-outputs',
                title: 'Inputs Outputs',
                loadComponent: () => import('./dashboard/pages/input-output/input-output.component')
             },
             {
                path: 'material',
                title: 'Angular Material',
                loadComponent: () => import('./dashboard/pages/material/material.component')
             },
             {
                path: '**',
                redirectTo: 'control-flow',
                pathMatch: 'full'
             }
        ]
    },
    // Ruta por defecto
    {
        path: '',
        // redirectTo: '/dashboard',
        // Funciones en el router: no puede ser asíncrono
        redirectTo: (route) => { // Al ser función, podemos realizar inyecciones de dependencias
         console.log(route);

         /*
         const authService = inject(AuthService);
         if(autService.isLoggedIn) Si está autenticado redirecciona a...
         */

         return "/dashboard/material";
        },
        pathMatch: 'full'
    }
];

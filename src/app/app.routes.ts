import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { Missiesoverzicht } from './missiesoverzicht/missiesoverzicht';
import { Nieuwemissietoevoegen } from './nieuwemissietoevoegen/nieuwemissietoevoegen';
import { Statuswijzigen } from './statuswijzigen/statuswijzigen';
import { Filterfunctie } from './filterfunctie/filterfunctie';

export const routes: Routes = [
     {
        path: 'dashboard',
        title: 'Dashboard',
        component: Dashboard,
    },
    {
        path: 'missiesoverzicht',
        title: 'Missies overzicht',
        component: Missiesoverzicht,
    },

       {
        path: 'nieuwemissietoevoegen',
        title: 'Nieuwe missie toevoegen',
        component: Nieuwemissietoevoegen,
    },
    {
        path: 'statuswijzigen',
        title: 'Status wijzigen',
        component: Statuswijzigen,
    },
    {
        path: 'filterfunctie',
        title: 'Filterfunctie',
        component: Filterfunctie,
    },
];

import { Routes } from '@angular/router';
import { Formulaire } from './components/formulaire/formulaire';
import { ListeDesDemandes } from './components/liste-des-demandes/liste-des-demandes';

export const routes: Routes = [
    {
        path: '', component: Formulaire 
    },
    {
        path: 'demandes', component: ListeDesDemandes 
    }
    
];

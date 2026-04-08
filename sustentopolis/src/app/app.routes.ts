import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { Curiosidades } from './pages/curiosidades/curiosidades';
import { Situacao } from './pages/situacao/situacao';
import { Solucao } from './pages/solucao/solucao';

export const routes: Routes = [
    {path:'',component:Inicio},
    {path:'curiosidade',component:Curiosidades},
    {path:'situacao',component:Situacao},
    {path:'solucao',component:Solucao},
];

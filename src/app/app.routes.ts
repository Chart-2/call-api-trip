import { Routes } from '@angular/router';
import { Main } from './pages/main/main';
import { Detail } from './pages/detail/detail';
import { Insert } from './pages/insert/insert';
import { Edit } from './pages/edit/edit';
import { Notfound } from './pages/notfound/notfound';

export const routes: Routes = [
    {path: '', component: Main},
    {path: 'detail/:id', component: Detail},
    {path: 'insert', component: Insert},
    {path: 'edit/:id', component: Edit},
     {path: '**', component: Notfound},
    

];

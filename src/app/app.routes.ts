import { Routes } from '@angular/router';
import { Card } from './card/card';
import { Home } from './home/home';
import { Contact } from './contact/contact';
import { SingleListview } from './single-listview/single-listview';

export const routes: Routes = [
    { path: 'home', component: Home },
    { path: 'alan', component: Card },
    { path: 'contact', component: Contact },
    { path: 'singleview-list/:titleid', component: SingleListview },
    { path: '**', redirectTo: 'home' }
];

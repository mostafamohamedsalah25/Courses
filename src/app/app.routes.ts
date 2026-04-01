import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Order } from './components/order/order';
import { NotFound } from './components/not-found/not-found';
import { Contact } from './components/contact/contact';
import { About } from './components/about/about';

export const routes: Routes = [
    { path: '', redirectTo: '/home', pathMatch: 'full' },
    { path: 'home', component: Home },
    { path: 'courses', component: Order },
    { path: 'contact', component: Contact },
    { path: 'about', component: About },
    { path: '**', component: NotFound } 
];

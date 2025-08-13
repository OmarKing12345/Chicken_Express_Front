import { Routes } from '@angular/router';
import { Home } from './home/home';

export const routes: Routes = [
  { path: '', component: Home },   // Home page
  { path: '**', redirectTo: '' }   // Redirect any invalid path to Home
];

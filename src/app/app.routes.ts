import { Routes } from '@angular/router';

import { HomeComponent } from './pages/home/home';
import { Services } from './pages/services/services';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { Ecosystem } from './pages/ecosystem/ecosystem';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent
  },

  {
    path: 'services',
    component: Services
  },

  {
    path: 'about',
    component: About
  },

  {
    path: 'contact',
    component: Contact
  },

  {
    path: 'ecosystem',
    component: Ecosystem
  }
];
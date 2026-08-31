import { Routes } from '@angular/router';

import { ComponentsComponent } from './components/components.component';
import { ImkereiComponent } from './components/imkerei/imkerei.component';
import { ImpressumComponent } from './examples/impressum/impressum.component';
import { SachkundenachweisComponent } from './examples/sachkundenachweis/sachkundenachweis.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: ComponentsComponent },
  { path: 'home/regionalerHonig', component: ImkereiComponent },
  { path: 'impressum', component: ImpressumComponent },
  { path: 'sachkunde', component: SachkundenachweisComponent }
];

import { Routes } from '@angular/router';
import { ChildComponent } from './child.component';

export const appRoutes: Routes = [
  { path: '', component: ChildComponent },
  { path: 'child', component: ChildComponent }
];

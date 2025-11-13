import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ChildComponent } from './child.component';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [CommonModule, RouterModule, ChildComponent],
  template: `
    <h1>Angular 18 - Signals demo</h1>
    <app-child></app-child>
    <a routerLink="/child">Ir a Child (ruta)</a>
    <router-outlet></router-outlet>
  `
})
export class AppComponent {}

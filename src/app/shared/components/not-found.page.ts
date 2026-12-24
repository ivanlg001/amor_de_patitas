import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({ selector: 'app-not-found-page', standalone: true, imports: [RouterLink], template: '<main><h1>Página no encontrada</h1><a routerLink="/dashboard">Volver al inicio</a></main>' })
export class NotFoundPage {}

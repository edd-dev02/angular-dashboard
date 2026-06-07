import { Component } from '@angular/core';
import { routes } from '../../app.routes';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-side-menu',
  imports: [CommonModule, RouterModule],
  templateUrl: './side-menu.component.html',
  styleUrl: './side-menu.component.css',
})
export class SideMenu {

  // Generamos dinámicamente los elementos del menú, a partir de la configuración de rutas de la aplicación.
  public menuItems = routes
    .map(route => route.children ?? []) // Obtenemos las rutas hijas de cada ruta principal. Si una ruta no tiene children, devolvemos un arreglo vacío.
    .flat() // Convertimos el arreglo de arreglos en un único arreglo plano.
    .filter(route => route && route.path) // Eliminamos rutas inválidas o sin path definido.
    .filter(route => !route.path?.includes(':'))  // Excluimos rutas con parámetros dinámicos, por ejemplo: user/:id
    .filter(route => !route.path?.includes('*'));  // Excluimos la ruta comodín **

  constructor() {
  }

}

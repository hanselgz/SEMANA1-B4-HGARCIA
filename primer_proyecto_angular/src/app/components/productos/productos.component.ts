import { Component } from '@angular/core';

@Component({
  selector: 'app-productos',
  standalone: false,
  templateUrl: './productos.component.html',
  styleUrl: './productos.component.scss'
})
export class ProductosComponent {

  productos = [
    {
      nombre: 'Laptop',
      precio: 4500,
      descripcion: 'Laptop para trabajo y estudio'
    },
    {
      nombre: 'Teclado',
      precio: 250,
      descripcion: 'Teclado mecánico para computadora'
    },
    {
      nombre: 'Mouse',
      precio: 150,
      descripcion: 'Mouse inalámbrico'
    }
  ];

}
import { Component, inject } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { Router } from '@angular/router';

import { ProductosDotnet }
from '../../../../core/services/productos-dotnet';

import { Producto } from '../../models/producto.model';

@Component({
  selector: 'app-crear-producto-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './crear-producto-page.html'
  ,
  styleUrls: ['./crear-producto-page.less']
})
export class CrearProductoPage {

  private productosService = inject(ProductosDotnet);

  private router = inject(Router);

  producto: Producto = {
    id: undefined,
    nombre: '',
    descripcion: '',
    precio: 0,
    fecha_registro: undefined,
    cantidad: 0
  };

  guardar(): void {

    this.productosService
      .crearProducto(this.producto)
      .subscribe({

        next: () => {

          this.router.navigate(['/']);
        }
      });
  }
}
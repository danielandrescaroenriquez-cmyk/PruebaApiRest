import {
  ChangeDetectorRef,
  Component,
  inject,
  OnInit
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import {
  ActivatedRoute,
  Router,
  Navigation
} from '@angular/router';

import { catchError, of } from 'rxjs';

import { Producto } from '../../models/producto.model';
import { ProductosDotnet }
from '../../../../core/services/productos-dotnet';
import { ProductosPython } from '../../../../core/services/productos-python';

@Component({
  selector: 'app-editar-producto-page',
  standalone: true,

  imports: [
    CommonModule,
    FormsModule
  ],

  templateUrl: './editar-producto-page.html',

  styleUrls: ['./editar-producto-page.less']
})
export class EditarProductoPage
implements OnInit {

  private productosService =
    inject(ProductosDotnet);

  private productosPythonService =
    inject(ProductosPython);

  private route =
    inject(ActivatedRoute);

  private router =
    inject(Router);

  private cdr =
    inject(ChangeDetectorRef);

  id!: number;

  isLoading = true;

  errorMessage = '';

  producto: Producto = {
    id: 0,
    nombre: '',
    descripcion: '',
    precio: 0,
    fecha_registro: undefined,
    cantidad: 0
  };

  ngOnInit(): void {

    this.id = Number(
      this.route.snapshot.paramMap.get('id')
    );

    const navigation: Navigation | null =
      this.router.getCurrentNavigation();

    const state =
      navigation?.extras?.state as {
        producto?: any
      };

    if (state?.producto) {
      this.producto = this.mapProducto(state.producto);
      this.isLoading = false;
      return;
    }

    this.productosPythonService.obtenerProductoCached(this.id)
      .pipe(
        catchError((err) => {
          console.error('No se pudo obtener el producto para edición', err);
          this.errorMessage = 'No se pudo cargar el producto para edición.';
          this.isLoading = false;
          return of(this.producto);
        })
      )
      .subscribe((producto) => {
        this.producto = producto;
        this.isLoading = false;
        this.cdr.detectChanges();
      });
  }

  private mapProducto(raw: any): Producto {
    return {
      id: Number(raw.id ?? raw.productoId ?? 0),
      nombre: raw.nombre ?? raw.name ?? '',
      descripcion: raw.descripcion ?? raw.description ?? '',
      precio: Number(raw.precio ?? raw.price ?? 0),
      fecha_registro: raw.fecha_registro
        ? new Date(raw.fecha_registro)
        : undefined,
      cantidad: Number(raw.cantidad ?? raw.quantity ?? 0)
    };
  }

  actualizar(): void {

    this.productosService
      .actualizarProducto(
        this.id,
        this.producto
      )
      .subscribe({

        next: () => {

          this.router.navigate(['/']);
        }
      });
  }
}
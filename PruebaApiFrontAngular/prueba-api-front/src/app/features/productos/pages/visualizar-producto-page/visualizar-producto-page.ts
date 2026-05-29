import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, Navigation } from '@angular/router';
import { Producto } from '../../models/producto.model';
import { ProductosPython } from '../../../../core/services/productos-python';

@Component({
  selector: 'app-visualizar-producto-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './visualizar-producto-page.html',
  styleUrls: ['./visualizar-producto-page.less']
})
export class VisualizarProductoPage implements OnInit {

  private productosPython = inject(ProductosPython);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  producto: Producto | null = null;
  isLoading = true;
  errorMessage = '';

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    const navigation: Navigation | null = this.router.getCurrentNavigation();
    const state = navigation?.extras?.state as { producto?: any };

    if (state?.producto) {
      this.producto = state.producto;
      this.isLoading = false;
      return;
    }

    this.productosPython.obtenerProductoCached(id).subscribe({
      next: (p) => {
        this.producto = p;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('No se pudo cargar producto', err);
        this.errorMessage = 'No se pudo cargar el producto.';
        this.isLoading = false;
      }
    });
  }
}

import { AfterViewInit, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { catchError, finalize, of } from 'rxjs';
import { ProductosPython } from '../../../../core/services/productos-python';
import { ProductosDotnet } from '../../../../core/services/productos-dotnet';
import { Producto } from '../../models/producto.model';
import { ProductosTable } from '../../components/productos-table/productos-table';

@Component({
  selector: 'app-productos-page',
  standalone: true,

  imports: [CommonModule, RouterModule, FormsModule, ProductosTable],
  styleUrls: ['./productos-page.less'],
  templateUrl: './productos-page.html'
})

export class ProductosPage implements OnInit, AfterViewInit {


  constructor(
    private productosService: ProductosPython,
    private productosWriteService: ProductosDotnet,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  productos: Producto[] = [];

  productosFiltrados: Producto[] = [];

  isLoading = true;

  errorMessage = '';

  searchText = '';
  fromDate?: string | null = null;
  toDate?: string | null = null;

  ngOnInit(): void {
    this.isLoading = true;
  }

  ngAfterViewInit(): void {
    this.loadProductos();
  }

  private loadProductos(): void {
    this.productosService.obtenerProductos()
      .pipe(
        catchError((err) => {
          console.error(err);
          this.errorMessage = 'No se pudieron cargar los productos.';
          this.updateData([]);
          return of([]);
        }),
        finalize(() => {
          this.isLoading = false;
          this.cdr.detectChanges();
        })
      )
      .subscribe((data) => {
        this.updateData(data);
      });
  }

  private updateData(data: Producto[]): void {
    console.log('Productos cargados:', data);
    this.productos = data;
    this.productosFiltrados = [...data];
    this.cdr.detectChanges();
  }

  editar(producto: Producto): void {
    this.router.navigate(['/editar', producto.id], {
      state: { producto }
    });
  }

  onSearch(event: Event): void {
    this.searchText = (event.target as HTMLInputElement).value.toLowerCase();
    this.applyFilters();
  }

  onDateChange(): void {
    this.applyFilters();
  }

  private applyFilters(): void {
    const text = this.searchText?.trim().toLowerCase() ?? '';
    const from = this.fromDate ? new Date(this.fromDate) : undefined;
    const to = this.toDate ? new Date(this.toDate) : undefined;

    this.productosFiltrados = this.productos.filter((producto) => {
      const matchesText = text === '' || (producto.nombre ?? '').toLowerCase().includes(text);

      if (!from && !to) {
        return matchesText;
      }

      const fecha = producto.fecha_registro ? new Date(producto.fecha_registro) : undefined;
      if (!fecha) return matchesText;

      if (from && fecha < from) return false;
      if (to && fecha > to) return false;

      return matchesText;
    });
  }

  descontar(producto: Producto): void {
    if (!producto.id) return;
    if ((producto.cantidad ?? 0) <= 0) return;

    const nuevo = Number(producto.cantidad ?? 0) - 1;

    this.productosWriteService.actualizarProducto(producto.id, { ...producto, cantidad: nuevo })
      .subscribe({
        next: (res) => {
          console.log('PUT response (descontar):', res);
          const status = res?.status ?? 200;
          if (status === 200 || status === 201 || status === 204) {
            const idx = this.productos.findIndex(p => Number(p.id) === Number(producto.id));
            if (idx >= 0) this.productos[idx].cantidad = nuevo;

            const idx2 = this.productosFiltrados.findIndex(p => Number(p.id) === Number(producto.id));
            if (idx2 >= 0) this.productosFiltrados[idx2].cantidad = nuevo;

            this.cdr.detectChanges();
          } else {
            console.warn('Unexpected PUT status on descontar:', status);
          }
        },
        error: (err) => console.error('Error descontando producto', err)
      });
  }

  ver(producto: Producto): void {
    this.router.navigate(['/ver', producto.id], { state: { producto } });
  }

  incrementar(producto: Producto): void {
    if (!producto.id) return;

    const nuevo = Number(producto.cantidad ?? 0) + 1;

    this.productosWriteService.actualizarProducto(producto.id, { ...producto, cantidad: nuevo })
      .subscribe({
        next: (res) => {
          console.log('PUT response (incrementar):', res);
          const status = res?.status ?? 200;
          if (status === 200 || status === 201 || status === 204) {
            const idx = this.productos.findIndex(p => Number(p.id) === Number(producto.id));
            if (idx >= 0) this.productos[idx].cantidad = nuevo;

            const idx2 = this.productosFiltrados.findIndex(p => Number(p.id) === Number(producto.id));
            if (idx2 >= 0) this.productosFiltrados[idx2].cantidad = nuevo;

            this.cdr.detectChanges();
          } else {
            console.warn('Unexpected PUT status on incrementar:', status);
          }
        },
        error: (err) => console.error('Error incrementando producto', err)
      });
  }
}
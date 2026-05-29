import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';

import { Producto } from '../../features/productos/models/producto.model';

@Injectable({
  providedIn: 'root'
})
export class ProductosPython {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:8000';
  // Simple in-memory cache filled by obtenerProductos()
  private cache: Producto[] | null = null;

  obtenerProductos(): Observable<Producto[]> {
    return this.http.get<any[]>(`${this.apiUrl}/api/v1/productos`)
      .pipe(
        map(items => items.map(item => this.mapProducto(item))),
        map(products => {
          this.cache = products;
          return products;
        })
      );
  }

  obtenerProducto(id: number): Observable<Producto> {
    return this.http.get<any>(`${this.apiUrl}/api/v1/productos/${id}`)
      .pipe(map(item => this.mapProducto(item)));
  }

  obtenerProductoCached(id: number): Observable<Producto> {
    if (this.cache) {
      const found = this.cache.find(p => Number(p.id) === Number(id));
      if (found) {
        return of(found);
      }
    }

    return this.obtenerProducto(id);
  }

  private mapProducto(raw: any): Producto {
    return {
      id: raw.id ?? raw.productoId ?? undefined,
      nombre: raw.nombre ?? raw.name ?? '',
      descripcion: raw.descripcion ?? raw.description ?? '',
      precio: Number(raw.precio ?? raw.price ?? 0),
      fecha_registro: raw.fecha_registro
        ? new Date(raw.fecha_registro)
        : undefined,
      cantidad: Number(raw.cantidad ?? raw.quantity ?? 0)
    };
  }
}
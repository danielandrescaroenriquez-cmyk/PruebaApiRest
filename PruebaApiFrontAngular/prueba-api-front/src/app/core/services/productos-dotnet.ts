import { Injectable, inject } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';
import { HttpResponse } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ProductosDotnet {

  private http = inject(HttpClient);

  private apiUrl = 'https://localhost:7043/api/v1/productos';

  crearProducto(producto: any): Observable<any> { 

    console.log('ProductosDotnet.crearProducto -> URL:', this.apiUrl, 'payload:', this.toPayload(producto));

    return this.http.post(
      this.apiUrl,
      this.toPayload(producto)
    );
  }

  actualizarProducto(
    id: number,
    producto: any
  ): Observable<HttpResponse<any>> {

    const url = `${this.apiUrl}/${id}`;
    console.log('ProductosDotnet.actualizarProducto -> URL:', url, 'payload:', this.toPayload(producto));

    return this.http.put<any>(
      url,
      this.toPayload(producto),
      { observe: 'response' }
    );
  }

  private toPayload(producto: any): any {
    return {
      nombre: producto.nombre ?? '',
      descripcion: producto.descripcion ?? '',
      precio: Number(producto.precio ?? 0),
      cantidad: Number(producto.cantidad ?? 0)
    };
  }
}
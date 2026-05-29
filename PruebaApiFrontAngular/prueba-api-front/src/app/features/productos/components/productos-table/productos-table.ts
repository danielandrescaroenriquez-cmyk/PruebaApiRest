import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Producto } from '../../models/producto.model';

@Component({
  selector: 'app-productos-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './productos-table.html',
  styleUrls: ['./productos-table.less'],
})
export class ProductosTable {
  @Input() productos: Producto[] = [];
  @Input() isLoading = false;
  @Input() errorMessage = '';
  @Output() edit = new EventEmitter<Producto>();
  @Output() view = new EventEmitter<Producto>();
  @Output() descontar = new EventEmitter<Producto>();
  @Output() incrementar = new EventEmitter<Producto>();
}


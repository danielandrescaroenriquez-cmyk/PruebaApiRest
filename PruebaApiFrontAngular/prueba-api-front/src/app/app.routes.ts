import { Routes } from '@angular/router';

import { ProductosPage }
from './features/productos/pages/productos-page/productos-page';

import { CrearProductoPage }
from './features/productos/pages/crear-producto-page/crear-producto-page';

import { EditarProductoPage}
from './features/productos/pages/editar-producto-page/editar-producto-page';
import { VisualizarProductoPage } from './features/productos/pages/visualizar-producto-page/visualizar-producto-page';

export const routes: Routes = [

  {
    path: '',
    component: ProductosPage
  },

  {
    path: 'crear',
    component: CrearProductoPage
  },

  {
    path: 'editar/:id',
    component: EditarProductoPage
  }
  ,
  {
    path: 'ver/:id',
    component: VisualizarProductoPage
  }
];
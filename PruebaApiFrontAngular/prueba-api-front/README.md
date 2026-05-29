# PruebaApiFront - Frontend Angular 21

## Descripción General

Este proyecto corresponde al frontend de la aplicación de inventario desarrollada como parte de la prueba técnica.

La aplicación fue construida utilizando **Angular 21** y proporciona una interfaz moderna para la administración de productos, permitiendo realizar consultas, registros, actualizaciones y control de inventario mediante la integración con los servicios backend desarrollados en .NET 8 y Python FastAPI.

La solución sigue buenas prácticas de desarrollo Angular, aplicando una organización basada en características (Feature-Based Architecture), componentes reutilizables, servicios desacoplados e inyección de dependencias.

---

# Objetivos del Frontend

La aplicación permite:

* Consultar productos registrados.
* Filtrar productos por nombre.
* Filtrar productos por fecha de registro.
* Crear nuevos productos.
* Editar productos existentes.
* Visualizar información detallada de un producto.
* Incrementar cantidades de inventario.
* Descontar cantidades de inventario.
* Actualizar automáticamente la información mostrada en la grilla.

---

# Arquitectura de la Solución

La aplicación se encuentra organizada siguiendo una estructura modular orientada a funcionalidades.

```text
src/app
│
├── core
│   └── services
│
├── features
│   └── productos
│       ├── components
│       ├── models
│       └── pages
│
├── shared
│
├── app.config.ts
├── app.routes.ts
└── app.ts
```

Esta estructura facilita la mantenibilidad, escalabilidad y reutilización de componentes.

---

# Funcionalidades Implementadas

## Gestión de Productos

### Crear Producto

Permite registrar nuevos productos consumiendo el backend .NET mediante:

```http
POST /api/v1/productos
```

---

### Editar Producto

Permite modificar la información de productos existentes mediante:

```http
PUT /api/v1/productos/{id}
```

---

### Visualizar Producto

Permite consultar la información detallada de un producto específico desde la interfaz gráfica.

---

### Consultar Productos

Obtiene la información desde el backend Python utilizando:

```http
GET /api/v1/productos
```

---

## Gestión de Inventario

Se incorporaron acciones directas desde la tabla para:

### Incrementar Cantidad

Permite aumentar las existencias disponibles de un producto.

### Descontar Cantidad

Permite disminuir existencias y visualizar inmediatamente el cambio reflejado en la grilla.

---

## Filtros

La aplicación permite realizar búsquedas mediante:

### Nombre

Filtrado parcial por coincidencia de texto.

### Fecha de Registro

Filtrado por fecha exacta de creación del producto.

---

# Componentes Principales

## Páginas

Ubicación:

```text
src/app/features/productos/pages
```

Incluye:

* Lista de productos
* Crear producto
* Editar producto
* Visualizar producto

---

## Tabla de Productos

Ubicación:

```text
src/app/features/productos/components/productos-table
```

Responsabilidades:

* Mostrar productos.
* Ejecutar acciones de edición.
* Ejecutar acciones de visualización.
* Incrementar cantidades.
* Descontar cantidades.
* Refrescar datos automáticamente.

---

## Modelo de Datos

Ubicación:

```text
src/app/features/productos/models/producto.model.ts
```

Define la interfaz utilizada por toda la aplicación.

Ejemplo:

```typescript
export interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  fecha_registro: string;
  cantidad: number;
}
```

---

# Integración con APIs

La aplicación consume dos servicios independientes.

## Backend Python

Responsable de las operaciones de lectura.

Servicio:

```text
ProductosPython
```

Endpoint:

```http
GET http://localhost:8000/api/v1/productos
```

Funciones:

* Consultar productos.
* Aplicar filtros.
* Obtener detalle de productos.

---

## Backend .NET

Responsable de las operaciones de escritura.

Servicio:

```text
ProductosDotnet
```

Endpoints:

```http
POST https://localhost:7043/api/v1/productos

PUT https://localhost:7043/api/v1/productos/{id}
```

Funciones:

* Registrar productos.
* Actualizar productos.
* Gestionar cantidades de inventario.

---

# Rutas de Navegación

| Ruta          | Descripción               |
| ------------- | ------------------------- |
| `/`           | Lista de productos        |
| `/crear`      | Registro de producto      |
| `/editar/:id` | Edición de producto       |
| `/ver/:id`    | Visualización de producto |

---

# Buenas Prácticas Implementadas

## Angular Standalone Components

Se utilizaron componentes standalone para simplificar la configuración y reducir dependencias innecesarias.

## Inyección de Dependencias

Los servicios son gestionados mediante el sistema de DI de Angular.

## HttpClient

Toda la comunicación con APIs externas se realiza mediante HttpClient.

## Router

La navegación se encuentra desacoplada mediante Angular Router.

## Separación por Features

La organización basada en funcionalidades facilita la escalabilidad del proyecto.

---

# Configuración del Ambiente Local

## Requisitos

* Node.js 20 o superior
* npm 10 o superior
* Angular CLI 21
* Backend .NET en ejecución
* Backend Python en ejecución

---

## Instalación

Ubicarse en la raíz del proyecto:

```bash
npm install
```

---

## Configuración de APIs

### Servicio Python

Archivo:

```text
src/app/core/services/productos-python.service.ts
```

Ejemplo:

```typescript
private apiUrl =
'http://localhost:8000/api/v1/productos';
```

---

### Servicio .NET

Archivo:

```text
src/app/core/services/productos-dotnet.service.ts
```

Ejemplo:

```typescript
private apiUrl =
'https://localhost:7043/api/v1/productos';
```

---

# Ejecución Local

## Modo Desarrollo

```bash
ng serve
```

Aplicación disponible en:

```text
http://localhost:4200
```

---

# Build de Producción

```bash
ng build
```

Los artefactos generados se almacenan en:

```text
dist/
```

---

# SSR (Server Side Rendering)

La aplicación incluye soporte para SSR mediante Angular Universal.

Ejecutar:

```bash
npm run serve:ssr:prueba-api-front
```

---

# Pruebas

Ejecutar pruebas unitarias:

```bash
npm test
```

---

# Mejoras Implementadas

Durante el desarrollo se incorporaron mejoras adicionales sobre los requerimientos iniciales:

* Diseño responsive.
* Tabla estilizada y optimizada para lectura.
* Actualización inmediata de cantidades en la grilla.
* Cache temporal para mejorar navegación.
* Navegación desacoplada mediante rutas.
* Reutilización de formularios para creación y edición.
* Separación de servicios por responsabilidad.

---

# Cumplimiento de Requerimientos

| Requerimiento                         | Estado |
| ------------------------------------- | ------ |
| Angular (última versión)              | ✅      |
| Formulario de registro                | ✅      |
| Tabla de productos                    | ✅      |
| Filtro por nombre                     | ✅      |
| Filtro por fecha                      | ✅      |
| Botón editar                          | ✅      |
| Botón visualizar                      | ✅      |
| Incrementar cantidades                | ✅      |
| Descontar cantidades                  | ✅      |
| Actualización inmediata de inventario | ✅      |
| Arquitectura Angular                  | ✅      |
| Services                              | ✅      |
| Components                            | ✅      |
| Routing                               | ✅      |
| Integración Backend .NET              | ✅      |
| Integración Backend Python            | ✅      |

---

# Conclusión

La aplicación frontend cumple satisfactoriamente todos los requerimientos funcionales y técnicos definidos para la prueba.

La solución proporciona una interfaz moderna, mantenible y escalable para la administración de inventario, integrándose de manera transparente con los servicios backend desarrollados en .NET 8 y Python FastAPI.

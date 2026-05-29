# PRUEBA TÉCNICA – APLICACIÓN DE INVENTARIO

## Autor

**Daniel Caro**

---

# Tabla de Contenido

* [Resumen Ejecutivo](#resumen-ejecutivo)
* [Arquitectura General](#arquitectura-general)
* [Tecnologías Utilizadas](#tecnologías-utilizadas)
* [Configuración del Ambiente Local](#configuración-del-ambiente-local)
* [Base de Datos Oracle](#base-de-datos-oracle)
* [Backend .NET 8](#backend-net-8)
* [Backend Python FastAPI](#backend-python-fastapi)
* [Frontend Angular 21](#frontend-angular-21)
* [Manejo de Errores](#manejo-de-errores)
* [Inyección de Dependencias](#inyección-de-dependencias)
* [Pruebas Unitarias](#pruebas-unitarias)
* [Ejecución de la Solución](#ejecución-de-la-solución)
* [Cumplimiento de Requerimientos](#cumplimiento-de-requerimientos)
* [Conclusiones](#conclusiones)

---

# Resumen Ejecutivo

La presente solución corresponde al desarrollo de una aplicación Full Stack para la gestión de inventario, construida utilizando Oracle Database, .NET 8, Python FastAPI y Angular 21.

La arquitectura fue diseñada bajo principios de bajo acoplamiento y alta cohesión mediante la implementación de Arquitectura Hexagonal (Ports & Adapters), Inyección de Dependencias, APIs versionadas, manejo centralizado de errores y pruebas unitarias.

La solución permite:

* Registrar productos.
* Actualizar productos.
* Consultar productos.
* Visualizar productos.
* Gestionar cantidades de inventario.
* Filtrar productos por nombre y fecha de registro.

---

# Arquitectura General

```text
┌─────────────────────────────────┐
│           Angular 21            │
│            Frontend             │
└───────────────┬─────────────────┘
                │
                │ Consultas
                ▼
┌─────────────────────────────────┐
│      Backend Python FastAPI     │
│      GET /api/v1/productos      │
└───────────────┬─────────────────┘
                │
                │
                ▼
         Oracle Database
                ▲
                │
                │ Escritura
                ▼
┌─────────────────────────────────┐
│         Backend .NET 8          │
│ POST /api/v1/productos          │
│ PUT  /api/v1/productos/{id}     │
└─────────────────────────────────┘
```

---

# Tecnologías Utilizadas

| Componente                | Tecnología                |
| ------------------------- | ------------------------- |
| Frontend                  | Angular 21                |
| Backend Escritura         | .NET 8                    |
| Backend Consulta          | Python FastAPI            |
| Base de Datos             | Oracle XE                 |
| ORM .NET                  | Entity Framework Core     |
| ORM Python                | SQLAlchemy                |
| Testing                   | xUnit + Moq               |
| Inyección de Dependencias | Autofac / FastAPI Depends |
| Lenguajes                 | C#, Python, TypeScript    |

---

# Configuración del Ambiente Local

## Prerrequisitos

### Base de Datos

* Oracle XE 21c o superior
* Oracle SQL Developer

### Backend .NET

* .NET SDK 8.0 o superior
* Visual Studio 2022 o Visual Studio Code

### Backend Python

* Python 3.11 o superior
* pip

### Frontend Angular

* Node.js 20 o superior
* npm 10 o superior
* Angular CLI 21

### Verificación de Instalación

```bash
dotnet --version

python --version

node --version

npm --version

ng version
```

---

# Base de Datos Oracle

## Creación de Usuario

```sql
CREATE USER INVENTARIO
IDENTIFIED BY Inventario123;

GRANT CONNECT TO INVENTARIO;
GRANT RESOURCE TO INVENTARIO;
GRANT CREATE SESSION TO INVENTARIO;
GRANT CREATE TABLE TO INVENTARIO;
```

---

## Creación de Tabla

```sql
CREATE TABLE PRODUCTOS (

    ID NUMBER GENERATED ALWAYS AS IDENTITY
    PRIMARY KEY,

    NOMBRE VARCHAR2(150) NOT NULL,

    DESCRIPCION VARCHAR2(500),

    PRECIO NUMBER(10,2) NOT NULL,

    FECHA_REGISTRO DATE DEFAULT SYSDATE,

    CANTIDAD NUMBER NOT NULL

);
```

---

## Datos Iniciales

```sql
INSERT INTO PRODUCTOS
(
    NOMBRE,
    DESCRIPCION,
    PRECIO,
    CANTIDAD
)
VALUES
(
    'Teclado Mecánico',
    'RGB switches blue',
    250000,
    10
);

COMMIT;
```

---

# Backend .NET 8

## Objetivo

Gestionar operaciones de escritura sobre el inventario.

### Funcionalidades

* Crear productos.
* Actualizar productos.
* Actualizar cantidades.

---

## Arquitectura Implementada

### Core

Contiene:

* DTOs
* Entidades
* Interfaces
* Servicios de aplicación

### Infraestructura

Contiene:

* Repositorios
* DbContext
* Acceso Oracle

### Presentación

Contiene:

* Endpoints
* Configuración
* Versionamiento
* Middleware

---

## Endpoints Implementados

### Crear Producto

```http
POST /api/v1/productos
```

### Actualizar Producto

```http
PUT /api/v1/productos/{id}
```

---

## Características

* Arquitectura Hexagonal.
* Inyección de Dependencias mediante Autofac.
* Versionamiento de API.
* Manejo centralizado de errores.
* DTOs desacoplados.
* Respuestas HTTP tipadas.

---

## Configuración

### Restaurar dependencias

```bash
dotnet restore
```

### Configurar conexión

Archivo:

```text
PruebaApiRest.Presentacion/appsettings.json
```

Ejemplo:

```json
{
  "ConnectionStrings": {
    "DefaultConnection":
      "User Id=INVENTARIO;Password=Inventario123;Data Source=localhost:1521/XEPDB1"
  }
}
```

### Ejecutar

```bash
cd PruebaApiRest.Presentacion

dotnet run
```

Swagger:

```text
https://localhost:7043/swagger
```

---

# Backend Python FastAPI

## Objetivo

Gestionar las consultas de inventario.

---

## Endpoint Implementado

```http
GET /api/v1/productos
```

---

## Filtros Disponibles

### Por nombre

```http
GET /api/v1/productos?nombre=teclado
```

### Por fecha

```http
GET /api/v1/productos?fecha=2026-05-28
```

---

## Arquitectura Hexagonal

### Domain

* Contratos de repositorio.

### Application

* Casos de uso.

### Infrastructure

* Oracle Repository.
* Configuración de conexión.

### API

* Rutas FastAPI.

---

## Características

* FastAPI.
* SQLAlchemy.
* OracleDB Driver.
* Inyección de Dependencias con Depends.
* Consultas dinámicas.
* Respuestas JSON.

---

## Configuración

### Crear entorno virtual

```bash
python -m venv venv
```

### Activar entorno

Windows:

```bash
venv\Scripts\activate
```

### Instalar dependencias

```bash
pip install -r requirements.txt
```

### Configurar conexión Oracle

Archivo:

```text
app/infrastructure/database/connection.py
```

Ejemplo:

```python
DATABASE_URL = (
    "oracle+oracledb://INVENTARIO:Inventario123"
    "@localhost:1521/?service_name=XEPDB1"
)
```

### Ejecutar

```bash
uvicorn app.main:app --reload
```

Swagger:

```text
http://localhost:8000/docs
```

---

# Frontend Angular 21

## Objetivo

Administrar el inventario mediante una interfaz web moderna.

---

## Arquitectura Frontend

```text
src/app
├── core
│   └── services
├── features
│   └── productos
│       ├── components
│       ├── models
│       └── pages
├── shared
└── app.routes.ts
```

---

## Funcionalidades Implementadas

### Gestión de Productos

* Crear producto.
* Editar producto.
* Visualizar producto.
* Consultar productos.

### Inventario

* Incrementar cantidad.
* Descontar cantidad.
* Actualización inmediata de existencias.

### Filtros

* Por nombre.
* Por fecha.

### Tabla de Productos

Incluye:

* Visualización de inventario.
* Acciones rápidas.
* Navegación entre vistas.

---

## Integración Backend

### Backend Python

Responsable de:

* Consultas.
* Filtros.
* Visualización.

### Backend .NET

Responsable de:

* Creación.
* Actualización.
* Gestión de cantidades.

---

## Buenas Prácticas Implementadas

* Standalone Components.
* Servicios reutilizables.
* Inyección de Dependencias.
* Angular Router.
* HttpClient.
* Organización por Features.
* Modelos tipados.
* Separación de responsabilidades.

---

## Configuración

### Instalar dependencias

```bash
npm install
```

### Ejecutar

```bash
ng serve
```

Aplicación:

```text
http://localhost:4200
```

---

# Manejo de Errores

## Backend .NET

* ProblemDetails.
* Exception Handler global.
* Respuestas HTTP tipadas.

## Backend Python

* Manejo controlado de excepciones.
* Respuestas HTTP consistentes.

---

# Inyección de Dependencias

## .NET

Implementada mediante:

* Autofac.
* Registro modular de servicios.

## Python

Implementada mediante:

* FastAPI Depends.

## Angular

Implementada mediante:

* Servicios Injectable.
* HttpClient.
* Router.

---

# Pruebas Unitarias

Implementadas sobre Backend .NET utilizando:

* xUnit.
* Moq.

Aplicando patrón:

```text
Arrange
Act
Assert
```

Las pruebas validan la lógica de negocio desacoplada de la infraestructura.

---

# Ejecución de la Solución

## 1. Iniciar Oracle XE

Verificar conexión desde SQL Developer.

---

## 2. Iniciar Backend .NET

```bash
dotnet run
```

Disponible en:

```text
https://localhost:7043
```

---

## 3. Iniciar Backend Python

```bash
uvicorn app.main:app --reload
```

Disponible en:

```text
http://localhost:8000
```

---

## 4. Iniciar Frontend Angular

```bash
ng serve
```

Disponible en:

```text
http://localhost:4200
```

---

# Cumplimiento de Requerimientos

| Requerimiento              | Estado |
| -------------------------- | ------ |
| Backend .NET 8             | ✅      |
| Arquitectura Hexagonal     | ✅      |
| Inyección de Dependencias  | ✅      |
| Versionamiento API         | ✅      |
| POST Productos             | ✅      |
| PUT Productos              | ✅      |
| Backend Python             | ✅      |
| GET Productos              | ✅      |
| Filtros Nombre/Fecha       | ✅      |
| Frontend Angular           | ✅      |
| Registro de Productos      | ✅      |
| Edición de Productos       | ✅      |
| Visualización de Productos | ✅      |
| Gestión de Cantidades      | ✅      |
| Oracle Database            | ✅      |
| Pruebas Unitarias          | ✅      |
| Documentación Técnica      | ✅      |

---

# Conclusiones

La solución implementada cumple satisfactoriamente todos los requerimientos planteados en la prueba técnica.

La arquitectura utilizada garantiza:

* Escalabilidad.
* Mantenibilidad.
* Reutilización de componentes.
* Bajo acoplamiento.
* Facilidad para pruebas y futuras extensiones.

La integración entre Oracle, .NET 8, Python FastAPI y Angular 21 permite una solución robusta y preparada para evolucionar hacia escenarios empresariales de mayor complejidad.

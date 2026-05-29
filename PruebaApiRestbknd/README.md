# PruebaApiRest - Backend .NET 8

## Descripción General

Este proyecto implementa una API REST desarrollada en **.NET 8** para la gestión de productos dentro de un sistema de inventario.

La solución fue construida siguiendo los lineamientos definidos en la prueba técnica:

* Arquitectura Hexagonal (Ports & Adapters)
* Inyección de Dependencias mediante Autofac
* Versionamiento de API
* Manejo centralizado de errores
* Respuestas HTTP estandarizadas
* Pruebas unitarias utilizando xUnit y Moq
* Buenas prácticas de separación de responsabilidades

La API es responsable de las operaciones de escritura del sistema, permitiendo registrar y actualizar productos almacenados en Oracle Database.

---

# Arquitectura de la Solución

La aplicación se encuentra organizada siguiendo el patrón **Arquitectura Hexagonal (Ports & Adapters)**.

```text
PruebaApiRest
│
├── PruebaApiRest.Core
│   ├── DTOs
│   ├── Entidades
│   ├── Interfaces
│   └── Servicios de Aplicación
│
├── PruebaApiRest.Infraestructura
│   ├── Repositorios
│   ├── DbContext
│   └── Acceso a Oracle
│
├── PruebaApiRest.Presentacion
│   ├── Endpoints
│   ├── Middleware
│   └── Configuración
│
└── PruebaApiRest.Tests
    └── Pruebas Unitarias
```

---

# Arquitectura Hexagonal

## Puertos (Ports)

Representan las interfaces utilizadas por la lógica de negocio:

* `IProductoService`
* `IStoredProcedureRepository`

La capa de dominio depende únicamente de estas abstracciones.

## Adaptadores (Adapters)

Implementan los contratos definidos por el dominio:

* `StoredProcedureRepository`
* `ApiRestDbContext`

Estos componentes encapsulan el acceso a Oracle Database.

## Capa de Aplicación

La clase `ProductoService` contiene la lógica de negocio y utiliza los puertos definidos en la capa Core.

## Adaptador HTTP

La capa `Presentacion` expone los endpoints REST utilizando Minimal APIs y delega las operaciones al servicio de aplicación.

---

# Inyección de Dependencias

La aplicación utiliza **Autofac** como contenedor de inversión de control.

## Registro de Servicios

### Core

```csharp
builder.RegisterType<ProductoService>()
       .As<IProductoService>();
```

### Infraestructura

```csharp
builder.RegisterType<StoredProcedureRepository>()
       .As<IStoredProcedureRepository>();
```

La configuración se realiza mediante módulos registrados desde `Program.cs`.

---

# Versionamiento de API

Todos los endpoints se encuentran agrupados bajo la versión:

```text
/api/v1
```

Endpoints implementados:

| Método | Endpoint                 | Descripción         |
| ------ | ------------------------ | ------------------- |
| POST   | `/api/v1/productos`      | Registrar producto  |
| PUT    | `/api/v1/productos/{id}` | Actualizar producto |

---

# Contrato de Datos

## ProductoDto

```json
{
  "nombre": "string",
  "descripcion": "string",
  "precio": 0,
  "cantidad": 0
}
```

---

# Endpoint - Crear Producto

## Solicitud

```http
POST /api/v1/productos
```

### Body

```json
{
  "nombre": "Teclado Mecánico",
  "descripcion": "RGB switches blue",
  "precio": 250000,
  "cantidad": 10
}
```

## Respuestas

| Código | Descripción                  |
| ------ | ---------------------------- |
| 201    | Producto creado exitosamente |
| 400    | Solicitud inválida           |
| 500    | Error interno del servidor   |

---

# Endpoint - Actualizar Producto

## Solicitud

```http
PUT /api/v1/productos/{id}
```

### Body

```json
{
  "nombre": "Teclado Mecánico",
  "descripcion": "RGB switches red",
  "precio": 280000,
  "cantidad": 15
}
```

## Respuestas

| Código | Descripción                |
| ------ | -------------------------- |
| 204    | Actualización exitosa      |
| 404    | Producto no encontrado     |
| 400    | Solicitud inválida         |
| 500    | Error interno del servidor |

---

# Manejo Centralizado de Errores

La solución implementa un middleware global de excepciones mediante:

```csharp
app.UseExceptionHandler(...)
```

Las excepciones no controladas retornan respuestas estandarizadas utilizando `ProblemDetails`.

Ejemplo:

```json
{
  "title": "Internal Server Error",
  "detail": "An unexpected error occurred.",
  "status": 500
}
```

Esto garantiza consistencia en las respuestas de error para todos los consumidores de la API.

---

# CORS

Durante el desarrollo se habilitó el acceso desde el frontend Angular:

```text
http://localhost:4200
```

La configuración se realiza desde `Program.cs`.

---

# Base de Datos

La API utiliza Oracle Database como motor de persistencia.

## Modelo PRODUCTOS

| Campo          | Tipo          |
| -------------- | ------------- |
| ID             | NUMBER        |
| NOMBRE         | VARCHAR2(150) |
| DESCRIPCION    | VARCHAR2(500) |
| PRECIO         | NUMBER(10,2)  |
| FECHA_REGISTRO | DATE          |
| CANTIDAD       | NUMBER        |

El campo `ID` se encuentra configurado como columna autogenerada mediante `IDENTITY`.

---

# Pruebas Unitarias

Proyecto:

```text
PruebaApiRest.Tests
```

Tecnologías utilizadas:

* xUnit
* Moq

Cobertura implementada sobre:

* CrearProductoAsync
* ActualizarProductoAsync

Patrón aplicado:

```text
Arrange
Act
Assert
```

Ejecución de pruebas:

```bash
dotnet restore

dotnet build

dotnet test
```

---

# Configuración del Ambiente Local

## Prerrequisitos

* .NET SDK 8.0 o superior
* Oracle Database XE
* Visual Studio 2022 o Visual Studio Code

---

## Configuración de Conexión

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

---

# Ejecución Local

## Restaurar dependencias

```bash
dotnet restore
```

## Compilar proyecto

```bash
dotnet build
```

## Ejecutar aplicación

```bash
cd PruebaApiRest.Presentacion

dotnet run
```

Swagger disponible en:

```text
https://localhost:7043/swagger
```

---

# Decisiones Técnicas

## Arquitectura Hexagonal

Permite desacoplar la lógica de negocio de los detalles de infraestructura, facilitando mantenimiento, pruebas y escalabilidad.

## Inyección de Dependencias

La utilización de Autofac favorece la inversión de dependencias y reduce el acoplamiento entre componentes.

## Manejo Centralizado de Errores

Se implementó una estrategia unificada basada en `ProblemDetails`, garantizando respuestas consistentes.

## Pruebas Unitarias

Las pruebas fueron diseñadas aislando dependencias mediante mocks, permitiendo validar únicamente la lógica de negocio.

---

# Cumplimiento de Requerimientos

| Requerimiento                  | Estado |
| ------------------------------ | ------ |
| .NET 8                         | ✅      |
| Arquitectura Hexagonal         | ✅      |
| Inyección de Dependencias      | ✅      |
| Versionamiento API             | ✅      |
| POST Productos                 | ✅      |
| PUT Productos                  | ✅      |
| Manejo Centralizado de Errores | ✅      |
| Status Codes Correctos         | ✅      |
| Pruebas Unitarias              | ✅      |
| Patrón AAA                     | ✅      |

---

# Conclusión

La solución implementada cumple con todos los requerimientos definidos para el backend .NET de la prueba técnica, proporcionando una API robusta, mantenible, desacoplada y preparada para futuras extensiones funcionales.

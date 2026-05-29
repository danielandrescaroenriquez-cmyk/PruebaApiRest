# PruebaApiBackendPython - Backend FastAPI

## Descripción General

Este proyecto implementa una API REST desarrollada en **Python utilizando FastAPI**, encargada de las operaciones de consulta del sistema de inventario.

La solución fue construida siguiendo los requerimientos establecidos en la prueba técnica:

* Arquitectura Hexagonal (Ports & Adapters)
* Inyección de Dependencias
* Integración con Oracle Database
* Endpoint de consulta de productos
* Filtros por nombre y fecha de registro
* Separación de responsabilidades por capas
* Código desacoplado y mantenible

La API permite consultar productos registrados mediante filtros opcionales, sirviendo como backend de lectura para la aplicación Angular.

---

# Objetivo del Servicio

La responsabilidad principal de este backend es proporcionar consultas eficientes sobre los productos almacenados en Oracle Database.

Operaciones soportadas:

* Consultar todos los productos.
* Filtrar productos por nombre.
* Filtrar productos por fecha de registro.
* Combinar filtros de nombre y fecha.

---

# Arquitectura de la Solución

La aplicación implementa el patrón **Arquitectura Hexagonal (Ports & Adapters)** para garantizar independencia entre dominio, infraestructura y tecnología.

```text
PruebaApiBackendPython
│
├── app
│   │
│   ├── api
│   │   └── routes
│   │
│   ├── application
│   │   └── use_cases
│   │
│   ├── domain
│   │   └── ports
│   │
│   ├── infrastructure
│   │   ├── database
│   │   └── repositories
│   │
│   └── main.py
│
├── requirements.txt
└── README.md
```

---

# Arquitectura Hexagonal

## Dominio

Ubicación:

```text
app/domain/ports
```

Contiene los contratos utilizados por la aplicación.

### ProductoRepository

Define las operaciones que deben implementar los repositorios de acceso a datos.

La lógica de negocio depende únicamente de esta abstracción.

---

## Casos de Uso

Ubicación:

```text
app/application/use_cases
```

### ObtenerProductosUseCase

Responsable de coordinar la consulta de productos utilizando el puerto definido por el dominio.

Ventajas:

* No depende de Oracle.
* No depende de FastAPI.
* Puede reutilizarse con cualquier implementación futura.

---

## Infraestructura

Ubicación:

```text
app/infrastructure
```

Contiene los adaptadores concretos.

### OracleProductoRepository

Implementa el contrato `ProductoRepository`.

Responsabilidades:

* Construcción dinámica de consultas.
* Aplicación de filtros.
* Ejecución de SQL.
* Transformación de resultados.

---

## Adaptador HTTP

Ubicación:

```text
app/api/routes
```

### producto_routes.py

Expone el endpoint REST y delega la lógica al caso de uso.

---

# Endpoint Implementado

## Consultar Productos

```http
GET /api/v1/productos
```

---

## Parámetros Disponibles

| Parámetro | Tipo   | Obligatorio | Descripción                     |
| --------- | ------ | ----------- | ------------------------------- |
| nombre    | string | No          | Filtra por coincidencia parcial |
| fecha     | string | No          | Filtra por fecha de registro    |

---

## Ejemplos

### Obtener todos los productos

```http
GET /api/v1/productos
```

### Buscar por nombre

```http
GET /api/v1/productos?nombre=teclado
```

### Buscar por fecha

```http
GET /api/v1/productos?fecha=2026-05-28
```

### Buscar por nombre y fecha

```http
GET /api/v1/productos?nombre=teclado&fecha=2026-05-28
```

---

# Implementación de Filtros

## Filtro por Nombre

Se realiza mediante coincidencia parcial utilizando la cláusula SQL:

```sql
UPPER(NOMBRE) LIKE UPPER(:nombre)
```

Esto permite búsquedas sin sensibilidad a mayúsculas o minúsculas.

---

## Filtro por Fecha

Se implementa mediante:

```sql
TRUNC(FECHA_REGISTRO) =
TO_DATE(:fecha,'YYYY-MM-DD')
```

Garantizando comparaciones únicamente por fecha sin considerar la hora.

---

# Inyección de Dependencias

La aplicación utiliza el mecanismo nativo de FastAPI basado en `Depends`.

### Proveedores Implementados

#### get_db()

Responsable de crear y liberar sesiones de base de datos.

#### get_repository()

Construye el repositorio concreto utilizando la sesión activa.

#### get_obtener_productos_use_case()

Inyecta el repositorio dentro del caso de uso.

---

## Beneficios

* Bajo acoplamiento.
* Facilita pruebas unitarias.
* Reemplazo sencillo de implementaciones.
* Cumplimiento del principio de inversión de dependencias.

---

# Base de Datos

La aplicación utiliza Oracle Database como fuente de datos.

## Tabla PRODUCTOS

| Campo          | Tipo          |
| -------------- | ------------- |
| ID             | NUMBER        |
| NOMBRE         | VARCHAR2(150) |
| DESCRIPCION    | VARCHAR2(500) |
| PRECIO         | NUMBER(10,2)  |
| FECHA_REGISTRO | DATE          |
| CANTIDAD       | NUMBER        |

---

# Dependencias Principales

Archivo:

```text
requirements.txt
```

Dependencias utilizadas:

| Librería   | Propósito                  |
| ---------- | -------------------------- |
| FastAPI    | Framework REST             |
| Uvicorn    | Servidor ASGI              |
| SQLAlchemy | Acceso a datos             |
| OracleDB   | Driver Oracle              |
| Pydantic   | Validación y serialización |

---

# Configuración del Ambiente Local

## Requisitos

* Python 3.11 o superior
* Oracle Database XE
* Visual Studio Code
* Pip

---

## Crear Entorno Virtual

Windows:

```powershell
python -m venv venv
```

---

## Activar Entorno Virtual

```powershell
.\venv\Scripts\activate
```

---

## Instalar Dependencias

```powershell
pip install -r requirements.txt
```

---

# Configuración de Oracle

Archivo:

```text
app/infrastructure/database/connection.py
```

Ejemplo:

```python
DATABASE_URL = (
"oracle+oracledb://system:admin123@localhost:1521/?service_name=XEPDB1"
)
```

Ajustar según la configuración local del entorno.

---

# Ejecución Local

Iniciar servidor:

```powershell
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

---

## Swagger UI

Documentación interactiva:

```text
http://localhost:8000/docs
```

Documentación OpenAPI:

```text
http://localhost:8000/openapi.json
```

---

# Ejemplo de Respuesta

```json
[
  {
    "id": 1,
    "nombre": "Teclado Mecánico",
    "descripcion": "RGB switches blue",
    "precio": 250000,
    "fecha_registro": "2026-05-27T20:26:24",
    "cantidad": 10
  }
]
```

---

# Consideraciones de Despliegue

Para ambientes productivos se recomienda:

* Utilizar variables de entorno para credenciales.
* Deshabilitar `--reload`.
* Configurar CORS según los orígenes permitidos.
* Utilizar HTTPS.
* Implementar autenticación y autorización si el proyecto evoluciona.

Ejemplo:

```powershell
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

---

# Cumplimiento de Requerimientos

| Requerimiento             | Estado |
| ------------------------- | ------ |
| Python FastAPI            | ✅      |
| Endpoint GET Productos    | ✅      |
| Filtro por Nombre         | ✅      |
| Filtro por Fecha          | ✅      |
| Arquitectura Hexagonal    | ✅      |
| Inyección de Dependencias | ✅      |
| Oracle Database           | ✅      |
| Swagger/OpenAPI           | ✅      |
| Separación por Capas      | ✅      |

---

# Conclusión

La solución implementada cumple completamente con los requerimientos definidos para el backend Python de la prueba técnica.

La arquitectura hexagonal aplicada permite mantener una clara separación de responsabilidades, facilitando futuras extensiones, pruebas y cambios tecnológicos sin afectar la lógica de negocio principal.

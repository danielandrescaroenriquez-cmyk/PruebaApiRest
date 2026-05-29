
-- ============================================
-- CREAR USUARIO
-- ============================================

CREATE USER INVENTARIO
IDENTIFIED BY Inventario123;

-- ============================================
-- OTORGAR PERMISOS
-- ============================================

GRANT CONNECT TO INVENTARIO;
GRANT RESOURCE TO INVENTARIO;
GRANT CREATE SESSION TO INVENTARIO;
GRANT CREATE TABLE TO INVENTARIO;

-- ============================================
-- USAR ESQUEMA INVENTARIO
-- ============================================

ALTER SESSION SET CURRENT_SCHEMA = INVENTARIO;

-- ============================================
-- CREAR TABLA PRODUCTOS
-- ============================================

CREATE TABLE PRODUCTOS (

    ID NUMBER GENERATED ALWAYS AS IDENTITY
    PRIMARY KEY,

    NOMBRE VARCHAR2(150) NOT NULL,

    DESCRIPCION VARCHAR2(500),

    PRECIO NUMBER(10,2) NOT NULL,

    FECHA_REGISTRO DATE DEFAULT SYSDATE,

    CANTIDAD NUMBER NOT NULL
);

-- ============================================
-- INSERTAR DATOS DE PRUEBA
-- ============================================

INSERT INTO PRODUCTOS (
    NOMBRE,
    DESCRIPCION,
    PRECIO,
    CANTIDAD
)
VALUES (
    'Teclado Mecánico',
    'RGB switches blue',
    250000,
    10
);

INSERT INTO PRODUCTOS (
    NOMBRE,
    DESCRIPCION,
    PRECIO,
    CANTIDAD
)
VALUES (
    'Mouse Gamer',
    'Mouse inalámbrico',
    120000,
    15
);

COMMIT;

-- ============================================
-- CONSULTAR DATOS
-- ============================================

SELECT *
FROM PRODUCTOS;


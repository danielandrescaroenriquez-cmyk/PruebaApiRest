from sqlalchemy import text

from app.domain.ports.producto_repository import ProductoRepository


class OracleProductoRepository(ProductoRepository):

    def __init__(self, db):
        self.db = db

    def obtener_productos(self, nombre=None, fecha=None):

        query = """
        SELECT
            ID,
            NOMBRE,
            DESCRIPCION,
            PRECIO,
            FECHAREGISTRO,
            CANTIDAD
        FROM PRODUCTOS
        WHERE 1=1
        """

        params = {}

        if nombre:
            query += " AND LOWER(NOMBRE) LIKE LOWER(:nombre)"
            params["nombre"] = f"%{nombre}%"

        if fecha:
            query += """
            AND TRUNC(FECHAREGISTRO) =
            TO_DATE(:fecha,'YYYY-MM-DD')
            """
            params["fecha"] = fecha

        result = self.db.execute(text(query), params)

        productos = []

        for row in result:
            productos.append({
                "id": row[0],
                "nombre": row[1],
                "descripcion": row[2],
                "precio": float(row[3]),
                "fecha_registro": row[4],
                "cantidad": row[5]
            })

        return productos
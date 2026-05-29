from typing import Generator

from fastapi import APIRouter, Depends

from app.application.use_cases.obtener_productos import ObtenerProductosUseCase
from app.domain.ports.producto_repository import ProductoRepository
from app.infrastructure.database.connection import SessionLocal
from app.infrastructure.repositories.oracle_producto_repository import OracleProductoRepository

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def get_repository(db=Depends(get_db)) -> Generator[ProductoRepository, None, None]:
    yield OracleProductoRepository(db)


def get_obtener_productos_use_case(
    repository: ProductoRepository = Depends(get_repository)
) -> ObtenerProductosUseCase:
    return ObtenerProductosUseCase(repository)


@router.get("/api/v1/productos")
def obtener_productos(
    nombre: str = None,
    fecha: str = None,
    use_case: ObtenerProductosUseCase = Depends(get_obtener_productos_use_case)
):
    try:
        return use_case.execute(nombre, fecha)
    except Exception as e:
        return {"error": str(e)}
from app.domain.ports.producto_repository import ProductoRepository


class ObtenerProductosUseCase:

    def __init__(self, repository: ProductoRepository):
        self.repository = repository

    def execute(self, nombre=None, fecha=None):
        return self.repository.obtener_productos(nombre, fecha)
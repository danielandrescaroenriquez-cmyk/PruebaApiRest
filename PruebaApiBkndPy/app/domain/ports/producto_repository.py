from abc import ABC, abstractmethod

class ProductoRepository(ABC):

    @abstractmethod
    def obtener_productos(self, nombre=None, fecha=None):
        pass
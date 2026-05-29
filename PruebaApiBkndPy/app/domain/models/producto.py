from dataclasses import dataclass
from datetime import datetime

@dataclass
class Producto:
    id: int
    nombre: str
    descripcion: str
    precio: float
    fecha_registro: datetime
    cantidad: int
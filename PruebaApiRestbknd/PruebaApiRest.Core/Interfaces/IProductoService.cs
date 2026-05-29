using PruebaRestApi.Core.Dtos;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using PruebaRestApi.Core.Entidades;

namespace PruebaRestApi.Core.Interfaces
{
    public interface IProductoService
    {
       
        Task<Producto> CrearProductoAsync(ProductoDto producto);
        Task<bool> ActualizarProductoAsync(int id, ProductoDto producto);
    }
}

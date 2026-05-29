using PruebaRestApi.Core.Dtos;
using PruebaRestApi.Core.Entidades;
using PruebaRestApi.Core.Interfaces;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PruebaRestApi.Core.Servicios
{   
    public class ProductoService : IProductoService
    {
        private readonly IStoredProcedureRepository _spRepository;

        public ProductoService(IStoredProcedureRepository spRepository)
        {
            _spRepository = spRepository;
        }

        public async Task<Producto> CrearProductoAsync(ProductoDto productoDto)
        {
            var producto = new Producto
            {
                Nombre = productoDto.Nombre,
                Descripcion = productoDto.Descripcion,
                Precio = productoDto.Precio,
                Cantidad = productoDto.Cantidad,
                FechaRegistro = DateTime.Now
            };
            await _spRepository.InsertProduct(producto);
            return producto;
        }

        public async Task<bool> ActualizarProductoAsync(int id, ProductoDto productoDto)
        {
            var producto = new Producto
            {
                Id = id,
                Nombre = productoDto.Nombre,
                Descripcion = productoDto.Descripcion,
                Precio = productoDto.Precio,
                Cantidad = productoDto.Cantidad
            };
            await _spRepository.UpdateProduct(id,producto);
            return true;
        }
    }
}

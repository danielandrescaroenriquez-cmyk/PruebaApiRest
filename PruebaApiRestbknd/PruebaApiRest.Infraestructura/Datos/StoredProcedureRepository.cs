using Microsoft.EntityFrameworkCore;
using PruebaRestApi.Core.Entidades;
using PruebaRestApi.Core.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PruebaRestApi.Infraestructura.Datos
{
    public class StoredProcedureRepository: IStoredProcedureRepository
    {
        private readonly ApiRestDbContext _context;

        public StoredProcedureRepository(ApiRestDbContext context)
        {
            _context = context;
        }

        public async Task<List<T>> ExecuteStoredProcedure<T>(string storedProcedure, params object[] parameters) where T : class
        {
            try
            {

                return await _context.Set<T>().FromSqlRaw(storedProcedure, parameters).ToListAsync();

            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        public async Task<int> ExecuteNonQueryStoredProcedure(string storedProcedure, params object[] parameters)
        {
            try
            {
                var result = await _context.Productos
              .FromSqlRaw(storedProcedure, parameters).ToListAsync();
                return (int)result.LastOrDefault().Id;
            }catch(Exception ex)
            {
                throw ex;
            }
          
        }

        public async Task<Producto> InsertProduct(Producto producto)
        {
            producto.FechaRegistro = DateTime.UtcNow;
            _context.Productos.Add(producto);
            await _context.SaveChangesAsync();
            return producto;
        }

        public async Task<bool> UpdateProduct(int id, Producto producto)
        {
            var existente = await _context.Productos.FindAsync(id);
            if (existente is null) return false;

            existente.Nombre = producto.Nombre;
            existente.Descripcion = producto.Descripcion;
            existente.Precio = producto.Precio;
            existente.Cantidad = producto.Cantidad;

            _context.Productos.Update(existente);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}

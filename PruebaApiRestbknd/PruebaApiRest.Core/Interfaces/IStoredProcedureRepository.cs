using PruebaRestApi.Core.Entidades;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PruebaRestApi.Core.Interfaces
{
    public interface IStoredProcedureRepository
    {
        Task<List<T>> ExecuteStoredProcedure<T>(string storedProcedure, params object[] parameters) where T : class;
        Task<int> ExecuteNonQueryStoredProcedure(string storedProcedure, params object[] parameters);
        Task<Producto> InsertProduct(Producto producto);

        Task<bool> UpdateProduct(int id, Producto producto);

    }
}

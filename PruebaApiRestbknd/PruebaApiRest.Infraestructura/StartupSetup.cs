using Autofac.Core;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Diagnostics;
using Microsoft.Extensions.DependencyInjection;
using PruebaRestApi.Infraestructura.Datos;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Runtime.CompilerServices;
using System.Text;
using System.Threading.Tasks;

namespace PruebaRestApi.Infraestructura
{
    public static class StartupSetup
    {
        public static void AddDbContext(this IServiceCollection  services)
        {
         
            services.AddDbContext<ApiRestDbContext>((sp, options) =>
            {
                options.UseOracle("User Id=SYSTEM;Password=admin123;Data Source=localhost:1521/XEPDB1;");
            });
        }
        
    }
}

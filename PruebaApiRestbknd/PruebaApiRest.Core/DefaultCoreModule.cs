using Autofac;
using PruebaRestApi.Core.Interfaces;
using PruebaRestApi.Core.Servicios;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PruebaRestApi.Core
{
    public class DefaultCoreModule:Module
    {
        protected override void Load(ContainerBuilder builder)
        {
            builder.RegisterType<ProductoService>().As<IProductoService>().InstancePerLifetimeScope();
        }
    }
}

using Autofac;
using MediatR;
using PruebaRestApi.Compartido.Eventos;
using PruebaRestApi.Compartido.Interfaces;
using PruebaRestApi.Core.Interfaces;
using PruebaRestApi.Core.Servicios;
using PruebaRestApi.Infraestructura.Datos;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PruebaRestApi.Infraestructura
{
    public class DefaultInfraestructureModule : Module
    {
        public delegate object ServiceFactory(Type serviceFactory);
        protected override void Load(ContainerBuilder builder)
        {
            builder.RegisterType<StoredProcedureRepository>().As<IStoredProcedureRepository>().InstancePerLifetimeScope();

            builder.RegisterType<Mediator>().As<IMediator>().InstancePerLifetimeScope();
            builder.RegisterType<DomainEventDispatcher>().As<IDomainEventDispatcher>().InstancePerLifetimeScope();
            builder.Register<ServiceFactory>(context =>
            {
                var c = context.Resolve<IComponentContext>();
                return t => c.Resolve(t);
            });
            
        }
    }
}

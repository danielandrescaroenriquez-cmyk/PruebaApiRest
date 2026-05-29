using Microsoft.EntityFrameworkCore;
using PruebaRestApi.Core.Entidades;
using System;
using System.Collections.Generic;

namespace PruebaRestApi.Infraestructura 
{ 
public class ApiRestDbContext : DbContext
    {
        public ApiRestDbContext(DbContextOptions<ApiRestDbContext> options)
            : base(options)
        {
        }

        public DbSet<Producto> Productos { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Producto>()
                .ToTable("PRODUCTOS");
        }
    }

}
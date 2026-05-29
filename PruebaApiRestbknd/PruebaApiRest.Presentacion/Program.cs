using Autofac;
using Autofac.Extensions.DependencyInjection;
using Microsoft.AspNetCore.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.OpenApi.Models;
using PruebaRestApi.Core;
using PruebaRestApi.Core.Dtos;
using PruebaRestApi.Core.Entidades;
using PruebaRestApi.Core.Interfaces;
using PruebaRestApi.Infraestructura;

var builder = WebApplication.CreateBuilder(args);
builder.Host.UseServiceProviderFactory(new AutofacServiceProviderFactory());
// Add services to the container.

var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");
builder.Services.AddDbContext();

// Nota: no registramos controladores; usamos endpoints minimal API.
// builder.Services.AddControllers();

// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new OpenApiInfo { Title = "Prueba Api Rest ", Version = "v1" });
});

builder.Host.ConfigureContainer<ContainerBuilder>(containerBuilder =>
{
    containerBuilder.RegisterModule(new DefaultCoreModule());
    containerBuilder.RegisterModule(new DefaultInfraestructureModule());
});

// CORS (desarrollo)
var corsPolicy = "AllowAngularApp";
builder.Services.AddCors(options =>
{
    options.AddPolicy(corsPolicy,
        b => b.WithOrigins("http://localhost:4200")
              .AllowAnyMethod()
              .AllowAnyHeader());
});

var app = builder.Build();

// Manejo centralizado de errores (ProblemDetails)
app.UseExceptionHandler(exceptionHandlerApp =>
{
    exceptionHandlerApp.Run(async context =>
    {
        var feature = context.Features.Get<IExceptionHandlerPathFeature>();
        var ex = feature?.Error;

        var problem = new ProblemDetails
        {
            Title = "Error interno del servidor",
            Detail = ex?.Message,
            Status = StatusCodes.Status500InternalServerError
        };

        context.Response.StatusCode = StatusCodes.Status500InternalServerError;
        context.Response.ContentType = "application/problem+json";
        await context.Response.WriteAsJsonAsync(problem);
    });
});

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseCors(corsPolicy);

// Versionado: /api/v1/productos
app.MapPost("/api/v1/productos", async (IProductoService productoService, ProductoDto productoDto) =>
{
    var creado = await productoService.CrearProductoAsync(productoDto);
    return Results.Created($"/api/v1/productos/{creado.Id}", creado);
})
.WithName("CrearProductoV1")
.Produces<Producto>(201);

app.MapPut("/api/v1/productos/{id:int}", async (int id, IProductoService productoService, ProductoDto productoDto) =>
{
    var actualizado = await productoService.ActualizarProductoAsync(id, productoDto);
    return actualizado ? Results.NoContent() : Results.NotFound();
})
.WithName("ActualizarProductoV1")
.Produces(204)
.Produces(404);

app.Run();

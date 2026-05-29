using System;
using System.Threading.Tasks;
using Moq;
using Xunit;
using PruebaRestApi.Core.Servicios;
using PruebaRestApi.Core.Interfaces;
using PruebaRestApi.Core.Dtos;
using PruebaRestApi.Core.Entidades;

namespace PruebaApiRest.Tests
{
    public class ProductoServiceTests
    {
        [Fact]
        public async Task CrearProductoAsync_DebeRetornarProductoConIdYCampos_WhenDtoValido()
        {
            // Arrange
            var dto = new ProductoDto
            {
                Nombre = "Lapicero",
                Descripcion = "Azul",
                Precio = 1.5m,
                Cantidad = 100
            };

            var mockRepo = new Mock<IStoredProcedureRepository>();
            mockRepo
                .Setup(r => r.InsertProduct(It.IsAny<Producto>()))
                .ReturnsAsync((Producto p) =>
                {
                    p.Id = 1; // simular asignación de id por BD
                    return p;
                });

            var servicio = new ProductoService(mockRepo.Object);

            // Act
            var creado = await servicio.CrearProductoAsync(dto);

            // Assert
            Assert.NotNull(creado);
            Assert.Equal(1, creado.Id);
            Assert.Equal(dto.Nombre, creado.Nombre);
            Assert.Equal(dto.Descripcion, creado.Descripcion);
            Assert.Equal(dto.Precio, creado.Precio);
            Assert.Equal(dto.Cantidad, creado.Cantidad);
            mockRepo.Verify(r => r.InsertProduct(It.Is<Producto>(p =>
                p.Nombre == dto.Nombre &&
                p.Descripcion == dto.Descripcion &&
                p.Precio == dto.Precio &&
                p.Cantidad == dto.Cantidad
            )), Times.Once);
        }

        [Fact]
        public async Task ActualizarProductoAsync_DebeRetornarTrueYLlamarRepositorio_WhenProductoExiste()
        {
            // Arrange
            var id = 5;
            var dto = new ProductoDto
            {
                Nombre = "Cuaderno",
                Descripcion = "A4",
                Precio = 3.0m,
                Cantidad = 25
            };

            var mockRepo = new Mock<IStoredProcedureRepository>();
            mockRepo
                .Setup(r => r.UpdateProduct(id, It.IsAny<Producto>()))
                .ReturnsAsync(true);

            var servicio = new ProductoService(mockRepo.Object);

            // Act
            var resultado = await servicio.ActualizarProductoAsync(id, dto);

            // Assert
            Assert.True(resultado);
            mockRepo.Verify(r => r.UpdateProduct(id, It.Is<Producto>(p =>
                p.Id == id &&
                p.Nombre == dto.Nombre &&
                p.Descripcion == dto.Descripcion &&
                p.Precio == dto.Precio &&
                p.Cantidad == dto.Cantidad
            )), Times.Once);
        }

        [Fact]
        public async Task CrearProductoAsync_DebePropagarExcepcion_WhenRepositorioFalla()
        {
            // Arrange
            var dto = new ProductoDto
            {
                Nombre = "ErrorProd",
                Descripcion = "Err",
                Precio = 0m,
                Cantidad = 0
            };

            var mockRepo = new Mock<IStoredProcedureRepository>();
            mockRepo
                .Setup(r => r.InsertProduct(It.IsAny<Producto>()))
                .ThrowsAsync(new InvalidOperationException("DB error"));

            var servicio = new ProductoService(mockRepo.Object);

            // Act & Assert
            await Assert.ThrowsAsync<InvalidOperationException>(() => servicio.CrearProductoAsync(dto));
            mockRepo.Verify(r => r.InsertProduct(It.IsAny<Producto>()), Times.Once);
        }

        [Fact]
        public async Task ActualizarProductoAsync_DebePropagarExcepcion_WhenRepositorioFalla()
        {
            // Arrange
            var id = 10;
            var dto = new ProductoDto
            {
                Nombre = "ErrUpd",
                Descripcion = "Err",
                Precio = 2m,
                Cantidad = 1
            };

            var mockRepo = new Mock<IStoredProcedureRepository>();
            mockRepo
                .Setup(r => r.UpdateProduct(id, It.IsAny<Producto>()))
                .ThrowsAsync(new Exception("Update error"));

            var servicio = new ProductoService(mockRepo.Object);

            // Act & Assert
            await Assert.ThrowsAsync<Exception>(() => servicio.ActualizarProductoAsync(id, dto));
            mockRepo.Verify(r => r.UpdateProduct(id, It.IsAny<Producto>()), Times.Once);
        }
    }
}
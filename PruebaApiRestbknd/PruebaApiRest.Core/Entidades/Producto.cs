using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace PruebaRestApi.Core.Entidades;
[Table("PRODUCTOS")]
public partial class Producto
{
    [Key]
    [Column("ID")]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    public int Id { get; set; }

    [Column("NOMBRE")]
    public string Nombre { get; set; }

    [Column("DESCRIPCION")]
    public string Descripcion { get; set; }

    [Column("PRECIO")]
    public decimal Precio { get; set; }

    [Column("FECHAREGISTRO")]
    public DateTime FechaRegistro { get; set; }

    [Column("CANTIDAD")]
    public int Cantidad { get; set; }
}



function obtenerCarrito() 
{
    //--- Obtiene carrito guardado, si no hay nada, retorna array vacio ---//
    let carritoGuardado =
    localStorage.getItem("carrito");

    if(carritoGuardado == null)
    {
        return [];
    }

    return JSON.parse(carritoGuardado);
}

function cargarProductosCarrito() 
{
    let tabla = document.getElementById("tabla-carrito");

    let carrito = obtenerCarrito();

    //--- Variable total final ---//
    let totalFinal = 0;

    //--- Recorre productos ---//
    carrito.forEach(producto =>
    {
        //--- Crea fila HTML ---//
        let fila = `
        <tr>
            <td>${producto.nombre}</td>
            <td>${producto.cantidad}</td>
            <td>$${producto.precio}</td>
        </tr>
        `;

        //--- Agrega una fila a la tabla ---//
        tabla.innerHTML += fila;

        //--- Acumula total ---//
        totalFinal +=
        producto.precio * producto.cantidad;
    });

    //--- Cambia texto total final ---//
    document.getElementById("valor-final")
    .textContent =
    "El valor final a pagar es de: $" + totalFinal;
}

function limpiarCarrito() 
{
    //--- Borra carrito ---//
    localStorage.removeItem("carrito");

    alert("Carrito limpiado correctamente");

    //--- Recarga página para que desaparezca la tabla ---//
    location.reload();
}

//--- Asociar evento al botón cuando la página carga ---//
window.addEventListener("DOMContentLoaded", () =>
{
    cargarProductosCarrito();
    document.querySelector(".btn-limpiar-carrito").addEventListener("click", limpiarCarrito);
});
//--- Funcion que obtiene el carrito del LocalStorage, lo parsea a un array y lo retorna ---//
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

//--- Funcion que guarda el carrito recibido al LocalStorage, previamente transformado a string ---//
function guardarCarrito(carrito) 
{
    localStorage.setItem(
        "carrito",
        JSON.stringify(carrito)
    );
}

function sumarAlCarrito(e) 
{
    //--- Obtengo la referencia al elemento clickeado desde en base al evento (Propiedad exclusivamente de todos los Events) ---//
    let elementoClickeado = e.target;

    let productoHTML =
    elementoClickeado.parentElement;

    let nombreProducto =
    productoHTML
    .querySelector(".nombre-producto")
    .textContent;

    let precioProducto =
    productoHTML
    .querySelector(".precio-producto")
    .textContent;

    //--- Elimina el $ ---//
    precioProducto =
    precioProducto.replace("$", "");

    precioProducto =
    Number(precioProducto);

    let carrito = obtenerCarrito();

    //--- Busca producto repetido ---//
    let productoExistente =
    carrito.find(producto =>
        producto.nombre === nombreProducto
    );

    //--- Si no existe ---//
    if(productoExistente === undefined)
    {
        carrito.push({
            nombre: nombreProducto,
            precio: precioProducto,
            cantidad: 1
        });
    }
    else
    {
        //--- Si existe, suma cantidad ---//
        productoExistente.cantidad++;
    }

    alert(
        "Un/una: " +
        nombreProducto +
        " fue agregado al carrito"
    );

    console.log(carrito);

    guardarCarrito(carrito);
}

function restarDelCarrito(e) 
{
    //--- Obtengo la referencia al elemento clickeado desde en base al evento (Propiedad exclusivamente de todos los Events) ---//
    let elementoClickeado = e.target;

    let productoHTML =
    elementoClickeado.parentElement;

    let nombreProducto =
    productoHTML
    .querySelector(".nombre-producto")
    .textContent;

    //--- Obtiene carrito actual ---//
    let carrito = obtenerCarrito();

    //--- Si carrito vacío ---//
    if(carrito.length === 0)
    {
        alert("No hay ningún producto guardado en el carrito");
        return;
    }

    //--- Busca producto ---//
    let productoExistente =
    carrito.find(producto =>
        producto.nombre === nombreProducto
    );

    //--- Si no existe ---//
    if(productoExistente === undefined)
    {
        alert("No hay más " + nombreProducto + " en el carrito");

        return;
    }

    //--- Resta cantidad ---//
    productoExistente.cantidad--;

    alert(
        "Un/una: " +
        nombreProducto +
        " fue eliminado del carrito"
    );

    //--- Elimina productos con cantidad 0, creando un array con solo productos valids ---//
    carrito = carrito.filter(producto =>
        producto.cantidad > 0
    );

    console.log(carrito);

    guardarCarrito(carrito);
}

//--- [EVENTOS] Asociacion del evento "click" a los botones "+" y "-" con la funcion manejadora del evento ---//
window.addEventListener("DOMContentLoaded", () => 
{
    const botonesSumar = document.querySelectorAll(".btn-sumar-a-carrito");
    const botonesRestar = document.querySelectorAll(".btn-restar-a-carrito");

    botonesSumar.forEach(btn => btn.addEventListener("click", sumarAlCarrito));
    botonesRestar.forEach(btn => btn.addEventListener("click", restarDelCarrito));
});

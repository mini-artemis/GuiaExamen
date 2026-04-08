const inputNombre = document.getElementById('nombre');
const inputPrecio = document.getElementById('precio');
const inputCantidad = document.getElementById('cantidad');
const btnAgregar = document.getElementById('btnAgregar');
const totalDisplay = document.getElementById('totalDisplay');

let inventario = [];

function agregarProducto(nombre, precio, cantidad) {
    const nuevoProducto = {
        nombre: nombre,
        precio: precio,
        cantidad: cantidad
    };
    inventario.push(nuevoProducto);
}

function calcularInversionTotal() {
    let total = 0;
    for (let producto of inventario) {
        total += (producto.precio * producto.cantidad);
    }
    return total;
}

btnAgregar.addEventListener('click', function () {
    const nombreVal = inputNombre.value;
    const precioVal = inputPrecio.value;
    const cantidadVal = inputCantidad.value;

    agregarProducto(nombreVal, precioVal, cantidadVal);

    const nuevoTotal = calcularInversionTotal();

    totalDisplay.innerText = nuevoTotal;
})

    ;
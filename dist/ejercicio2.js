"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const carrito = [
    { nombre: "Laptop Gamer", precio: 1400, descuento: 0.10 },
    { nombre: "Mouse Inalambrico", precio: 39.99 },
    { nombre: "Teclado Mecánico", precio: 70, descuento: 0.13 },
    { nombre: "Monitor", precio: 190 }
];
let Total = 0;
console.log("===Detalles De La Compra===");
//Recorrido Usando forEach y El operador ternario
carrito.forEach((prod) => {
    const rebaja = prod.descuento ? prod.precio * prod.descuento : 0;
    const precioFinal = prod.precio - rebaja;
    Total += precioFinal;
    console.log(`${prod.nombre} | precio Base: $${prod.precio} | Precio Final: $${precioFinal.toFixed(2)}`);
});
console.log(`\nTotal a pagar: $${Total.toFixed(2)}`);
//# sourceMappingURL=ejercicio2.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const calcularPrecio = (precioBase, tipo, codigo) => {
    let SubTotal = precioBase;
    if (tipo === "VIP") {
        SubTotal += 20;
    }
    if (codigo && codigo.toUpperCase() === "ESTUDIANTE") {
        SubTotal = SubTotal * 0.50;
    }
    return SubTotal;
};
console.log("=== PRUEBA DE ENTRADA ===");
console.log("General normal: $" + calcularPrecio(10, "General"));
console.log("VIP normal: $" + calcularPrecio(10, "VIP"));
console.log("VIP con cupón: $" + calcularPrecio(10, "VIP", "ESTUDIANTE"));
//# sourceMappingURL=ejercicio3.js.map
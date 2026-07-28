Resolución de Ejercicios
Ejercicio 1 — Registro de Asistencia a Eventos
Ejercicio 2 — El Carrito de Compras
Ejercicio 3 — Calculadora de Entradas Universitarias
Cómo ejecutar los ejercicios
Relación con POE

Ejercicio 1 — Registro de Asistencia a Eventos

Solución
interface Asistente {
    nombre: string;
    carrera: string;
    email?: string;
    asiento: number;
}

const AsistenteCompleto: Asistente = {
    nombre: "Josué Alexander",
    carrera: "Ingeniería en Desarrollo de Software",
    email: "josueAlex@gmail.com",
    asiento: 4,
};

const AsistenteBasico: Asistente = {
    nombre: "Rai",
    carrera: "Ingeniería en Sistemas",
    asiento: 5,
}

function MostrarAsistente(asistente: Asistente): void {
    console.log("Ficha del asistente:");
    console.log(`nombre: ${asistente.nombre}`);
    console.log(`carrera: ${asistente.carrera}`);
}

if (AsistenteCompleto.email) {
    console.log(`email: ${AsistenteCompleto.email}`);
} else {
    console.log(`Email: No registrado`);
}

if(AsistenteCompleto.asiento !== undefined){
    console.log(`asiento asignado: #${AsistenteCompleto.asiento}`);
} else {
    console.log(`asiento: entrada general (sin numero)`)
}

MostrarAsistente(AsistenteCompleto);
MostrarAsistente(AsistenteBasico);

Salida esperada
email: josueAlex@gmail.com
asiento asignado: #4
Ficha del asistente:
nombre: Josué Alexander
carrera: Ingeniería en Desarrollo de Software
Ficha del asistente:
nombre: Rai
carrera: Ingeniería en Sistemas

Nota:
El operador ? en la interfaz indica que la propiedad es opcional.
Al validar con if (asistente.email), TypeScript evita errores de acceso a propiedades undefined.


Ejercicio 2 — El Carrito de Compras

Solución
interface producto{
    nombre: string;
    precio: number;
    descuento?: number;
}

const carrito: producto[] = [
    {nombre: "Laptop Gamer", precio: 1400, descuento: 0.10},
    {nombre: "Mouse Inalambrico", precio: 39.99},
    {nombre: "Teclado Mecánico", precio: 70, descuento: 0.13},
    {nombre: "Monitor", precio: 190}
];

let Total = 0;

console.log("===Detalles De La Compra===");
//Recorrido Usando forEach y El operador ternario
carrito.forEach((prod: producto) =>{
    const rebaja = prod.descuento ? prod.precio * prod.descuento : 0;
    const precioFinal = prod.precio - rebaja;

    Total += precioFinal;

    console.log(`${prod.nombre} | precio Base: $${prod.precio} | Precio Final: $${precioFinal.toFixed(2)}`);
});

console.log(`\nTotal a pagar: $${Total.toFixed(2)}`);

Salida esperada
===Detalles De La Compra===
Laptop Gamer | precio Base: $1400 | Precio Final: $1260.00
Mouse Inalambrico | precio Base: $39.99 | Precio Final: $39.99
Teclado Mecánico | precio Base: $70 | Precio Final: $60.90
Monitor | precio Base: $190 | Precio Final: $190.00

Total a pagar: $1550.89

Nota:
forEach es ideal cuando se necesita procesar cada elemento sin crear un nuevo arreglo.
El operador ternario simplifica condiciones simples de una sola línea.

Ejercicio 3 — Calculadora de Entradas Universitarias

Solución
type TipoBoleto = "General" | "VIP"

const calcularPrecio = (
    precioBase: number,
    tipo: TipoBoleto,
    codigo?: string

): number => {
    let SubTotal = precioBase;
    if (tipo === "VIP") {
        SubTotal += 20;
    }

    if (codigo && codigo.toUpperCase() === "ESTUDIANTE") {
        SubTotal = SubTotal * 0.50; 
    }

    return SubTotal;
}

console.log("=== PRUEBA DE ENTRADA ===");
console.log("General normal: $" + calcularPrecio(10, "General"));
console.log("VIP normal: $" + calcularPrecio(10, "VIP"));
console.log("VIP con cupón: $" + calcularPrecio(10, "VIP", "ESTUDIANTE"));

Salida esperada
=== PRUEBA DE ENTRADA ===
General normal: $10
VIP normal: $30
VIP con cupón: $15

Nota:
El parámetro codigo?: string debe ir al final de la lista de parámetros porque es opcional.
Las funciones flecha (=>) son la forma preferida para handlers de eventos en POE.

Cómo ejecutar los ejercicios
npx tsx ejercicio1.ts


Relación con POE:

Estos ejercicios sientan las bases para Programación Orientada a Eventos:

Concepto de TS practicado	Uso en POE
interface con propiedades opcionales	
Definir la estructura de los eventos y sus datos (payload)
Condicionales (if, ternario)	
Validar eventos y decidir qué acción tomar según su tipo
forEach	Procesar colas de eventos o listas de listeners (oyentes)
Funciones flecha	
Implementar handlers (manejadores) que se pasan como callbacks a los emisores de eventos Clases	
Modelar emisores de eventos y sistemas completos basados en eventos

// ==========================================
// FINTRACK - GESTIÓN DE MOVIMIENTOS
// ==========================================

// Importar funciones financieras
const {
    validarImporte,
    calcularSaldoTotal,
    calcularSaldoDisponible,
    formatearDinero
} = require("./finanzas");

// Arreglo de movimientos financieros
const movimientos = [
    {
        id: 1,
        descripcion: "Salario quincenal",
        tipo: "ingreso",
        categoria: "Salario",
        importe: 20000,
        fecha: "2026-12-15"
    },
    {
        id: 2,
        descripcion: "Supermercado",
        tipo: "gasto",
        categoria: "Alimentación",
        importe: 3500,
        fecha: "2026-12-16"
    },
    {
        id: 3,
        descripcion: "Autobús",
        tipo: "gasto",
        categoria: "Transporte",
        importe: 1500,
        fecha: "2026-12-17"
    },
    {
        id: 4,
        descripcion: "Restaurante",
        tipo: "gasto",
        categoria: "Alimentación",
        importe: 2500,
        fecha: "2026-12-18"
    },
    {
        id: 5,
        descripcion: "Fondo de emergencia",
        tipo: "ahorro",
        categoria: "Emergencias",
        importe: 5000,
        fecha: "2026-12-19"
    }
];

// Mostrar todos los movimientos
console.table(movimientos);

// Consultar la cantidad de movimientos
console.log(`Total de movimientos: ${movimientos.length}`);

// Consultar propiedades individuales
console.log(`Primer movimiento: ${movimientos[0].descripcion}`);
console.log(`Segundo movimiento: ${movimientos[1].descripcion}`);
console.log(`Último movimiento: ${movimientos.at(-1).descripcion}`);


// ==========================================
// ACUMULADORES FINANCIEROS
// ==========================================

let totalIngresos = 0;
let totalGastos = 0;
let totalAhorros = 0;

// ==========================================
// RECORRIDO DE MOVIMIENTOS FINANCIEROS
// ==========================================

console.log("\n================================");
console.log("HISTORIAL DE MOVIMIENTOS");
console.log("================================");

for (const movimiento of movimientos) {

    // Validar el importe del movimiento
    validarImporte(movimiento.importe);

    // Clasificar y acumular los importes
    if (movimiento.tipo === "ingreso") {

        totalIngresos += movimiento.importe;

    } else if (movimiento.tipo === "gasto") {

        totalGastos += movimiento.importe;

    } else if (movimiento.tipo === "ahorro") {

        totalAhorros += movimiento.importe;

    } else {

        throw new RangeError("Tipo de movimiento no válido.");

    }

    // Mostrar los movimientos
    console.log(`ID: ${movimiento.id}`);
    console.log(`Descripción: ${movimiento.descripcion}`);
    console.log(`Tipo: ${movimiento.tipo}`);
    console.log(`Categoría: ${movimiento.categoria}`);
    console.log(`Importe: ${formatearDinero(movimiento.importe)}`);
    console.log(`Fecha: ${movimiento.fecha}`);
    console.log("--------------------------------");
}

// ==========================================
// CÁLCULO DE SALDOS
// ==========================================

const saldoTotal = calcularSaldoTotal(
    totalIngresos,
    totalGastos
);

const saldoDisponible = calcularSaldoDisponible(
    saldoTotal,
    totalAhorros
);

// ==========================================
// RESUMEN FINANCIERO
// ==========================================

console.log("\n================================");
console.log("RESUMEN FINANCIERO");
console.log("================================");

console.log(`Ingresos: ${formatearDinero(totalIngresos)}`);
console.log(`Gastos: ${formatearDinero(totalGastos)}`);
console.log(`Ahorros: ${formatearDinero(totalAhorros)}`);
console.log(`Saldo total: ${formatearDinero(saldoTotal)}`);
console.log(`Saldo disponible: ${formatearDinero(saldoDisponible)}`);

console.log("================================");
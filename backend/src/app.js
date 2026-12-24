// ========================================
// FINTRACK - APLICACIÓN PRINCIPAL
// ========================================

// Importar funciones financieras

const {
    calcularSaldoTotal,
    calcularSaldoDisponible,
    formatearDinero,
    analizarSaldo
} = require("./finanzas");

// Información del usuario

const nombreUsuario = "Alexis Acosta";

// Importes expresados en centavos

const ingresos = 20000;
const gastos = 7500;
const ahorros = 5000;

// Procesamiento financiero

const saldoTotal = calcularSaldoTotal(
    ingresos,
    gastos
);

const saldoDisponible = calcularSaldoDisponible(
    saldoTotal,
    ahorros
);

const estado = analizarSaldo(saldoDisponible);

// Presentación de resultados

console.log("================================");
console.log("           FINTRACK");
console.log("================================");

console.log("Usuario:", nombreUsuario);
console.log("Ingresos:", formatearDinero(ingresos));
console.log("Gastos:", formatearDinero(gastos));
console.log("Ahorros:", formatearDinero(ahorros));
console.log("Saldo total:", formatearDinero(saldoTotal));
console.log("Saldo disponible:", formatearDinero(saldoDisponible));

console.log("================================");
console.log("ANÁLISIS FINANCIERO");
console.log("================================");

console.log("Estado:", estado);

if (estado === "Saldo positivo") {
    console.log("Tienes dinero disponible.");

} else if (estado === "Saldo agotado") {
    console.log("No tienes dinero disponible sin asignar.");

} else {
    console.log("Tus gastos y reservas superan tus ingresos.");
}

console.log("================================");
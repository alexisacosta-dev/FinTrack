// FinTrack - Motor de cálculos financieros

// Información del usuario
const nombreUsuario = "Alexis Acosta";

// Importes expresados en centavos
const ingresos = 20000;
const gastos = 18000;
const ahorros = 5000;

// Cálculos financieros
const saldoTotal = ingresos - gastos;
const saldoDisponible = saldoTotal - ahorros;

// Mostrar resultados
console.log("================================");
console.log("           FINTRACK");
console.log("================================");

console.log("Usuario:", nombreUsuario);
console.log("Ingresos: B/.", (ingresos / 100).toFixed(2));
console.log("Gastos: B/.", (gastos / 100).toFixed(2));
console.log("Ahorros: B/.", (ahorros / 100).toFixed(2));
console.log("Saldo total: B/.", (saldoTotal / 100).toFixed(2));
console.log("Saldo disponible: B/.", (saldoDisponible / 100).toFixed(2));

console.log("================================");


// Análisis del saldo disponible

console.log("ANÁLISIS FINANCIERO");
console.log("================================");

if (saldoDisponible > 0) {

    console.log("Estado: Saldo positivo");
    console.log("Tienes dinero disponible.");

} else if (saldoDisponible === 0) {

    console.log("Estado: Saldo agotado");
    console.log("No tienes dinero disponible sin asignar.");

} else {

    console.log("Estado: Saldo negativo");
    console.log("Tus gastos y reservas superan tus ingresos.");

}

console.log("================================");
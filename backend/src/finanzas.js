// FinTrack - Motor de cálculos financieros

// Información del usuario
const nombreUsuario = "Alexis Acosta";

// Importes expresados en centavos
const ingresos = 20000;
const gastos = 7500;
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
// ========================================
// FINTRACK - MÓDULO FINANCIERO
// ========================================

// Calcular el saldo total

function calcularSaldoTotal(ingresos, gastos) {
    return ingresos - gastos;
}

// Calcular el saldo disponible

function calcularSaldoDisponible(saldoTotal, ahorros) {
    return saldoTotal - ahorros;
}

// Formatear cantidades monetarias

function formatearDinero(centavos) {
    return "B/. " + (centavos / 100).toFixed(2);
}

// Analizar el estado financiero

function analizarSaldo(saldoDisponible) {

    if (saldoDisponible > 0) {
        return "Saldo positivo";

    } else if (saldoDisponible === 0) {
        return "Saldo agotado";

    } else {
        return "Saldo negativo";
    }
}

// Exportar las funciones

module.exports = {
    calcularSaldoTotal,
    calcularSaldoDisponible,
    formatearDinero,
    analizarSaldo
};
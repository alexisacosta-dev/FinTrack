// ========================================
// FINTRACK - MÓDULO FINANCIERO
// ========================================

// VALIDACIONES

function validarCentavos(valor) {

    if (typeof valor !== "number") {
        throw new TypeError(
            "El valor debe ser numérico."
        );
    }

    if (!Number.isSafeInteger(valor)) {
        throw new RangeError(
            "El valor debe ser un entero seguro en centavos."
        );
    }
}

function validarTotal(valor) {

    validarCentavos(valor);

    if (valor < 0) {
        throw new RangeError(
            "El total no puede ser negativo."
        );
    }
}

function validarImporte(valor) {

    validarCentavos(valor);

    if (valor <= 0) {
        throw new RangeError(
            "El importe debe ser mayor que cero."
        );
    }
}

// ========================================
// CÁLCULOS FINANCIEROS
// ========================================

function calcularSaldoTotal(ingresos, gastos) {

    validarTotal(ingresos);
    validarTotal(gastos);

    const resultado = ingresos - gastos;

    validarCentavos(resultado);

    return resultado;
}

function calcularSaldoDisponible(saldoTotal, ahorros) {

    validarCentavos(saldoTotal);
    validarTotal(ahorros);

    const resultado = saldoTotal - ahorros;

    validarCentavos(resultado);

    return resultado;
}

// ========================================
// FORMATO MONETARIO
// ========================================

function formatearDinero(centavos) {

    validarCentavos(centavos);

    const signo = centavos < 0 ? "-" : "";
    const cantidad = Math.abs(centavos);

    const unidades = Math.floor(cantidad / 100);
    const decimales = String(cantidad % 100).padStart(2, "0");

    return `B/. ${signo}${unidades}.${decimales}`;
}

// ========================================
// ANÁLISIS FINANCIERO
// ========================================

function analizarSaldo(saldoDisponible) {

    validarCentavos(saldoDisponible);

    if (saldoDisponible > 0) {
        return "Saldo positivo";

    } else if (saldoDisponible === 0) {
        return "Saldo agotado";

    } else {
        return "Saldo negativo";
    }
}

// ========================================
// EXPORTACIÓN DE FUNCIONES
// ========================================

module.exports = {
    validarCentavos,
    validarTotal,
    validarImporte,
    calcularSaldoTotal,
    calcularSaldoDisponible,
    formatearDinero,
    analizarSaldo
};
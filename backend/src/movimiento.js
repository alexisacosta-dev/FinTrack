// ==========================================
// FINTRACK - GESTIÓN DE MOVIMIENTOS
// ==========================================

const {
    validarImporte
} = require("./finanzas");

// ==========================================
// CALCULAR TOTALES FINANCIEROS
// ==========================================

function calcularTotales(movimientos) {

    // Validar que se reciba un arreglo
    if (!Array.isArray(movimientos)) {
        throw new TypeError(
            "Los movimientos deben proporcionarse en un arreglo."
        );
    }

    // Inicializar acumuladores
    let totalIngresos = 0;
    let totalGastos = 0;
    let totalAhorros = 0;

    // Recorrer los movimientos
    for (const movimiento of movimientos) {

        // Validar la estructura básica
        if (
            movimiento === null ||
            typeof movimiento !== "object" ||
            Array.isArray(movimiento)
        ) {
            throw new TypeError(
                "Cada movimiento debe ser un objeto."
            );
        }

        // Validar el importe monetario
        validarImporte(movimiento.importe);

        // Clasificar y acumular movimientos
        if (movimiento.tipo === "ingreso") {

            totalIngresos += movimiento.importe;

        } else if (movimiento.tipo === "gasto") {

            totalGastos += movimiento.importe;

        } else if (movimiento.tipo === "ahorro") {

            totalAhorros += movimiento.importe;

        } else {

            throw new RangeError(
                "Tipo de movimiento no válido."
            );

        }

        // Comprobar la precisión de los acumuladores
        if (
            !Number.isSafeInteger(totalIngresos) ||
            !Number.isSafeInteger(totalGastos) ||
            !Number.isSafeInteger(totalAhorros)
        ) {
            throw new RangeError(
                "El total supera el límite de enteros seguros."
            );
        }
    }

    // Retornar los resultados
    return {
        totalIngresos,
        totalGastos,
        totalAhorros
    };
}

// ==========================================
// EXPORTACIÓN DE FUNCIONES
// ==========================================

module.exports = {
    calcularTotales
};
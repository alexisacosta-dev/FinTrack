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
// REGISTRAR MOVIMIENTO FINANCIERO
// ==========================================

function registrarMovimiento(movimientos, nuevoMovimiento) {

    // Validar el arreglo de movimientos
    if (!Array.isArray(movimientos)) {
        throw new TypeError(
            "Los movimientos deben proporcionarse en un arreglo."
        );
    }

    // Validar el nuevo movimiento
    if (
        nuevoMovimiento === null ||
        typeof nuevoMovimiento !== "object" ||
        Array.isArray(nuevoMovimiento)
    ) {
        throw new TypeError(
            "El nuevo movimiento debe ser un objeto."
        );
    }

    // Validar el identificador
    if (
        !Number.isSafeInteger(nuevoMovimiento.id) ||
        nuevoMovimiento.id <= 0
    ) {
        throw new RangeError(
            "El ID debe ser un entero positivo y seguro."
        );
    }

    // Crear una copia del movimiento
    const movimiento = { ...nuevoMovimiento };

    // Validar los totales antes de modificar el arreglo
    calcularTotales([...movimientos, movimiento]);

    // Comprobar si el identificador ya existe
    const existeMovimiento = movimientos.some(
        actual => actual.id === movimiento.id
    );

    if (existeMovimiento) {
        throw new RangeError(
            "Ya existe un movimiento con ese ID."
        );
    }

    // Registrar el movimiento
    movimientos.push(movimiento);

    // Retornar una copia del movimiento registrado
    return { ...movimiento };
}

// ==========================================
// EXPORTACIÓN DE FUNCIONES
// ==========================================

module.exports = {
    calcularTotales,
    registrarMovimiento
};
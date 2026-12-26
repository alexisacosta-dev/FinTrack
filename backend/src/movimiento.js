// ==========================================
// FINTRACK - GESTIÓN DE MOVIMIENTOS
// ==========================================

const {
    validarImporte
} = require("./finanzas");

// ==========================================
// CONSTANTES
// ==========================================

const TIPOS_PERMITIDOS = [
    "ingreso",
    "gasto",
    "ahorro"
];

// ==========================================
// VALIDAR TEXTOS OBLIGATORIOS
// ==========================================

function validarTexto(valor, campo) {

    // Comprobar el tipo de dato
    if (typeof valor !== "string") {
        throw new TypeError(
            `El campo ${campo} debe ser un texto.`
        );
    }

    // Eliminar espacios innecesarios
    const textoLimpio = valor.trim();

    // Rechazar textos vacíos
    if (textoLimpio === "") {
        throw new RangeError(
            `El campo ${campo} no puede estar vacío.`
        );
    }

    return textoLimpio;
}

// ==========================================
// VALIDAR FECHA
// ==========================================

function validarFecha(fecha) {

    // Comprobar el tipo de dato
    if (typeof fecha !== "string") {
        throw new TypeError(
            "La fecha debe ser un texto."
        );
    }

    // Comprobar el formato AAAA-MM-DD
    const formatoFecha = /^\d{4}-\d{2}-\d{2}$/;

    if (!formatoFecha.test(fecha)) {
        throw new RangeError(
            "La fecha debe tener el formato AAAA-MM-DD."
        );
    }

    // Convertir la fecha a tiempo universal
    const fechaConvertida = new Date(
        `${fecha}T00:00:00.000Z`
    );

    // Comprobar que la fecha exista
    if (
        Number.isNaN(fechaConvertida.getTime()) ||
        fechaConvertida.toISOString().slice(0, 10) !== fecha
    ) {
        throw new RangeError(
            "La fecha introducida no existe."
        );
    }

    return fecha;
}

// ==========================================
// VALIDAR MOVIMIENTO FINANCIERO
// ==========================================

function validarMovimiento(movimiento) {

    // Validar la estructura del objeto
    if (
        movimiento === null ||
        typeof movimiento !== "object" ||
        Array.isArray(movimiento)
    ) {
        throw new TypeError(
            "El movimiento debe ser un objeto."
        );
    }

    // Validar el identificador
    if (
        !Number.isSafeInteger(movimiento.id) ||
        movimiento.id <= 0
    ) {
        throw new RangeError(
            "El ID debe ser un entero positivo y seguro."
        );
    }

    // Validar la descripción
    const descripcion = validarTexto(
        movimiento.descripcion,
        "descripción"
    );

    // Validar la categoría
    const categoria = validarTexto(
        movimiento.categoria,
        "categoría"
    );

    // Validar el tipo de movimiento
    const tipo = validarTexto(
        movimiento.tipo,
        "tipo"
    );

    if (!TIPOS_PERMITIDOS.includes(tipo)) {
        throw new RangeError(
            "Tipo de movimiento no válido."
        );
    }

    // Validar el importe
    validarImporte(movimiento.importe);

    // Validar la fecha
    const fecha = validarFecha(movimiento.fecha);

    // Retornar el movimiento normalizado
    return {
        id: movimiento.id,
        descripcion,
        tipo,
        categoria,
        importe: movimiento.importe,
        fecha
    };
}

// ==========================================
// CALCULAR TOTALES FINANCIEROS
// ==========================================

function calcularTotales(movimientos) {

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

        // Validar estructura básica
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

        // Clasificar y acumular importes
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

        // Comprobar la precisión monetaria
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

    // Validar la colección
    if (!Array.isArray(movimientos)) {
        throw new TypeError(
            "Los movimientos deben proporcionarse en un arreglo."
        );
    }

    // Validar y normalizar el nuevo movimiento
    const movimiento = validarMovimiento(nuevoMovimiento);

    // Comprobar que los totales sean seguros
    calcularTotales([...movimientos, movimiento]);

    // Comprobar identificadores duplicados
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

    // Retornar una copia del registro
    return { ...movimiento };
}

// ==========================================
// BUSCAR MOVIMIENTO POR IDENTIFICADOR
// ==========================================

function buscarMovimientoPorId(movimientos, id) {

    // Validar la colección
    if (!Array.isArray(movimientos)) {
        throw new TypeError(
            "Los movimientos deben proporcionarse en un arreglo."
        );
    }

    // Validar el tipo de dato del identificador
    if (typeof id !== "number") {
        throw new TypeError(
            "El ID debe ser numérico."
        );
    }

    // Validar el identificador
    if (!Number.isSafeInteger(id) || id <= 0) {
        throw new RangeError(
            "El ID debe ser un entero positivo y seguro."
        );
    }

    // Buscar el movimiento
    const movimientoEncontrado = movimientos.find(
        movimiento => movimiento.id === id
    );

    // Comprobar si existe
    if (movimientoEncontrado === undefined) {
        return null;
    }

    // Retornar una copia del movimiento encontrado
    return { ...movimientoEncontrado };
}

// ==========================================
// EXPORTACIÓN DE FUNCIONES
// ==========================================

module.exports = {
    validarTexto,
    validarFecha,
    validarMovimiento,
    calcularTotales,
    registrarMovimiento,
    buscarMovimientoPorId
}
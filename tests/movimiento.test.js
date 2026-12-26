// ==========================================
// FINTRACK - PRUEBAS DE MOVIMIENTOS
// ==========================================

const test = require("node:test");
const assert = require("node:assert/strict");

// Importar funciones de movimientos
const {
    validarTexto,
    validarFecha,
    validarMovimiento,
    registrarMovimiento
} = require("../backend/src/movimiento");

// ==========================================
// DATOS DE PRUEBA
// ==========================================

function crearMovimientoValido() {

    return {
        id: 1,
        descripcion: "Supermercado",
        tipo: "gasto",
        categoria: "Alimentación",
        importe: 3500,
        fecha: "2026-12-25"
    };

}

// ==========================================
// CM-01: REGISTRAR MOVIMIENTO VÁLIDO
// ==========================================

test("CM-01: Registrar un movimiento válido", () => {

    const movimientos = [];

    const nuevoMovimiento = crearMovimientoValido();

    const resultado = registrarMovimiento(
        movimientos,
        nuevoMovimiento
    );

    assert.strictEqual(movimientos.length, 1);

    assert.deepStrictEqual(
        movimientos[0],
        nuevoMovimiento
    );

    assert.deepStrictEqual(
        resultado,
        nuevoMovimiento
    );

});

// ==========================================
// CM-02: RECHAZAR ID DUPLICADO
// ==========================================

test("CM-02: Rechazar identificadores duplicados", () => {

    const movimientos = [
        crearMovimientoValido()
    ];

    const nuevoMovimiento = crearMovimientoValido();

    assert.throws(() => {

        registrarMovimiento(
            movimientos,
            nuevoMovimiento
        );

    }, RangeError);

    assert.strictEqual(movimientos.length, 1);

});

// ==========================================
// CM-03: RECHAZAR ID NEGATIVO
// ==========================================

test("CM-03: Rechazar identificadores negativos", () => {

    const movimiento = crearMovimientoValido();

    movimiento.id = -1;

    assert.throws(() => {

        validarMovimiento(movimiento);

    }, RangeError);

});

// ==========================================
// CM-04: RECHAZAR DESCRIPCIÓN VACÍA
// ==========================================

test("CM-04: Rechazar descripciones vacías", () => {

    const movimiento = crearMovimientoValido();

    movimiento.descripcion = "";

    assert.throws(() => {

        validarMovimiento(movimiento);

    }, RangeError);

});

// ==========================================
// CM-05: RECHAZAR TEXTOS CON ESPACIOS
// ==========================================

test("CM-05: Rechazar textos con espacios únicamente", () => {

    assert.throws(() => {

        validarTexto("     ", "descripción");

    }, RangeError);

});

// ==========================================
// CM-06: RECHAZAR CATEGORÍA VACÍA
// ==========================================

test("CM-06: Rechazar categorías vacías", () => {

    const movimiento = crearMovimientoValido();

    movimiento.categoria = "";

    assert.throws(() => {

        validarMovimiento(movimiento);

    }, RangeError);

});

// ==========================================
// CM-07: RECHAZAR TIPO DESCONOCIDO
// ==========================================

test("CM-07: Rechazar tipos de movimiento desconocidos", () => {

    const movimiento = crearMovimientoValido();

    movimiento.tipo = "desconocido";

    assert.throws(() => {

        validarMovimiento(movimiento);

    }, RangeError);

});

// ==========================================
// CM-08: RECHAZAR FECHA INEXISTENTE
// ==========================================

test("CM-08: Rechazar fechas inexistentes", () => {

    assert.throws(() => {

        validarFecha("2026-02-30");

    }, RangeError);

});

// ==========================================
// CM-09: RECHAZAR FORMATO INCORRECTO
// ==========================================

test("CM-09: Rechazar formatos de fecha incorrectos", () => {

    assert.throws(() => {

        validarFecha("25/12/2026");

    }, RangeError);

});

// ==========================================
// CM-10: ACEPTAR AÑO BISIESTO
// ==========================================

test("CM-10: Aceptar fechas válidas de años bisiestos", () => {

    const resultado = validarFecha("2024-02-29");

    assert.strictEqual(
        resultado,
        "2024-02-29"
    );

});

// ==========================================
// CM-11: RECHAZAR IMPORTE NEGATIVO
// ==========================================

test("CM-11: Rechazar movimientos con importe negativo", () => {

    const movimiento = crearMovimientoValido();

    movimiento.importe = -3500;

    assert.throws(() => {

        validarMovimiento(movimiento);

    }, RangeError);

});

// ==========================================
// CM-12: PROTEGER LOS DATOS EXISTENTES
// ==========================================

test("CM-12: Conservar el arreglo cuando falla un registro", () => {

    const movimientos = [
        crearMovimientoValido()
    ];

    // Crear una copia independiente del estado inicial
    const estadoInicial = structuredClone(movimientos);

    // Crear un movimiento inválido
    const movimientoInvalido = crearMovimientoValido();

    movimientoInvalido.id = 2;
    movimientoInvalido.importe = -5000;

    assert.throws(() => {

        registrarMovimiento(
            movimientos,
            movimientoInvalido
        );

    }, RangeError);

    // Comprobar que los datos permanezcan intactos
    assert.deepStrictEqual(
        movimientos,
        estadoInicial
    );

});
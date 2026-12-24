// ==========================================
// FINTRACK - PRUEBAS DE INTEGRACIÓN
// ==========================================

const test = require("node:test");
const assert = require("node:assert/strict");

// Importar funciones de movimientos
const {
    calcularTotales
} = require("../backend/src/movimiento");

// Importar funciones financieras
const {
    calcularSaldoTotal,
    calcularSaldoDisponible
} = require("../backend/src/finanzas");

// ==========================================
// DATOS DE PRUEBA
// ==========================================

function crearMovimientosBase() {

    return [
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
}

// ==========================================
// FUNCIÓN AUXILIAR DE PRUEBAS
// ==========================================

function procesarMovimientos(movimientos) {

    const {
        totalIngresos,
        totalGastos,
        totalAhorros
    } = calcularTotales(movimientos);

    const saldoTotal = calcularSaldoTotal(
        totalIngresos,
        totalGastos
    );

    const saldoDisponible = calcularSaldoDisponible(
        saldoTotal,
        totalAhorros
    );

    return {
        totalIngresos,
        totalGastos,
        totalAhorros,
        saldoTotal,
        saldoDisponible
    };
}

// ==========================================
// PI-01: MOVIMIENTOS ORIGINALES
// ==========================================

test("PI-01: Procesar movimientos originales", () => {

    const movimientos = crearMovimientosBase();

    const resultado = procesarMovimientos(movimientos);

    assert.deepStrictEqual(resultado, {
        totalIngresos: 20000,
        totalGastos: 7500,
        totalAhorros: 5000,
        saldoTotal: 12500,
        saldoDisponible: 7500
    });

});

// ==========================================
// PI-02: GASTO ADICIONAL
// ==========================================

test("PI-02: Procesar un gasto adicional de B/. 25.00", () => {

    const movimientos = crearMovimientosBase();

    movimientos.push({
        id: 6,
        descripcion: "Compra adicional",
        tipo: "gasto",
        categoria: "Otros",
        importe: 2500,
        fecha: "2026-12-20"
    });

    const resultado = procesarMovimientos(movimientos);

    assert.strictEqual(resultado.totalGastos, 10000);
    assert.strictEqual(resultado.saldoDisponible, 5000);

});

// ==========================================
// PI-03: SALDO DISPONIBLE AGOTADO
// ==========================================

test("PI-03: Agotar el saldo disponible", () => {

    const movimientos = crearMovimientosBase();

    movimientos.push({
        id: 6,
        descripcion: "Compra adicional",
        tipo: "gasto",
        categoria: "Otros",
        importe: 7500,
        fecha: "2026-12-20"
    });

    const resultado = procesarMovimientos(movimientos);

    assert.strictEqual(resultado.totalGastos, 15000);
    assert.strictEqual(resultado.saldoDisponible, 0);

});

// ==========================================
// PI-04: SALDO DISPONIBLE NEGATIVO
// ==========================================

test("PI-04: Generar un saldo disponible negativo", () => {

    const movimientos = crearMovimientosBase();

    movimientos.push({
        id: 6,
        descripcion: "Compra adicional",
        tipo: "gasto",
        categoria: "Otros",
        importe: 10000,
        fecha: "2026-12-20"
    });

    const resultado = procesarMovimientos(movimientos);

    assert.strictEqual(resultado.totalGastos, 17500);
    assert.strictEqual(resultado.saldoTotal, 2500);
    assert.strictEqual(resultado.saldoDisponible, -2500);

});

// ==========================================
// PI-05: ARREGLO VACÍO
// ==========================================

test("PI-05: Procesar un usuario sin movimientos", () => {

    const movimientos = [];

    const resultado = procesarMovimientos(movimientos);

    assert.deepStrictEqual(resultado, {
        totalIngresos: 0,
        totalGastos: 0,
        totalAhorros: 0,
        saldoTotal: 0,
        saldoDisponible: 0
    });

});

// ==========================================
// PI-06: IMPORTE NEGATIVO
// ==========================================

test("PI-06: Rechazar un movimiento con importe negativo", () => {

    const movimientos = crearMovimientosBase();

    movimientos.push({
        id: 6,
        descripcion: "Movimiento inválido",
        tipo: "gasto",
        categoria: "Otros",
        importe: -2500,
        fecha: "2026-12-20"
    });

    assert.throws(() => {
        procesarMovimientos(movimientos);
    }, RangeError);

});
// ========================================
// FINTRACK - PRUEBAS AUTOMATIZADAS
// ========================================

const test = require("node:test");
const assert = require("node:assert/strict");

// Importar funciones financieras

const {
    validarCentavos,
    validarTotal,
    validarImporte,
    calcularSaldoTotal,
    calcularSaldoDisponible,
    formatearDinero,
    analizarSaldo
} = require("../backend/src/finanzas");

// CP-01: Saldo positivo

test("CP-01: Calcular saldo positivo", () => {

    const total = calcularSaldoTotal(20000, 7500);

    const disponible = calcularSaldoDisponible(
        total,
        5000
    );

    assert.equal(total, 12500);
    assert.equal(disponible, 7500);
    assert.equal(analizarSaldo(disponible), "Saldo positivo");

});

// CP-02: Saldo agotado

test("CP-02: Calcular saldo agotado", () => {

    const total = calcularSaldoTotal(20000, 15000);

    const disponible = calcularSaldoDisponible(
        total,
        5000
    );

    assert.equal(total, 5000);
    assert.equal(disponible, 0);
    assert.equal(analizarSaldo(disponible), "Saldo agotado");

});

// CP-03: Saldo negativo

test("CP-03: Calcular saldo negativo", () => {

    const total = calcularSaldoTotal(20000, 18000);

    const disponible = calcularSaldoDisponible(
        total,
        5000
    );

    assert.equal(total, 2000);
    assert.equal(disponible, -3000);
    assert.equal(analizarSaldo(disponible), "Saldo negativo");

});

// CP-04: Formato monetario

test("CP-04: Formatear cantidades monetarias", () => {

    assert.equal(formatearDinero(20000), "B/. 200.00");
    assert.equal(formatearDinero(3575), "B/. 35.75");
    assert.equal(formatearDinero(0), "B/. 0.00");
    assert.equal(formatearDinero(-3000), "B/. -30.00");

});

// ========================================
// PRUEBAS DE VALIDACIÓN DE DATOS
// ========================================

// CP-05: Rechazar importes negativos

test("CP-05: Rechazar importes negativos", () => {

    assert.throws(() => {
        validarImporte(-500);
    }, RangeError);

});

// CP-06: Rechazar importes iguales a cero

test("CP-06: Rechazar importes iguales a cero", () => {

    assert.throws(() => {
        validarImporte(0);
    }, RangeError);

});

// CP-07: Rechazar cadenas de texto

test("CP-07: Rechazar valores de texto", () => {

    assert.throws(() => {
        validarCentavos("20000");
    }, TypeError);

});

// CP-08: Rechazar valores nulos

test("CP-08: Rechazar valores nulos", () => {

    assert.throws(() => {
        validarCentavos(null);
    }, TypeError);

});

// CP-09: Rechazar valores indefinidos

test("CP-09: Rechazar valores indefinidos", () => {

    assert.throws(() => {
        validarCentavos(undefined);
    }, TypeError);

});

// CP-10: Rechazar fracciones de centavo

test("CP-10: Rechazar centavos decimales", () => {

    assert.throws(() => {
        validarCentavos(150.75);
    }, RangeError);

});

// CP-11: Rechazar valores infinitos

test("CP-11: Rechazar valores infinitos", () => {

    assert.throws(() => {
        validarCentavos(Infinity);
    }, RangeError);

});

// CP-12: Rechazar valores NaN

test("CP-12: Rechazar valores NaN", () => {

    assert.throws(() => {
        validarCentavos(NaN);
    }, RangeError);

});

// CP-13: Permitir un importe de un centavo

test("CP-13: Aceptar el importe mínimo", () => {

    assert.doesNotThrow(() => {
        validarImporte(1);
    });

});

// CP-14: Permitir totales acumulados en cero

test("CP-14: Aceptar un total de cero", () => {

    assert.doesNotThrow(() => {
        validarTotal(0);
    });

});

// CP-15: Rechazar totales negativos

test("CP-15: Rechazar totales negativos", () => {

    assert.throws(() => {
        validarTotal(-100);
    }, RangeError);

});

// CP-16: Rechazar enteros fuera del rango seguro

test("CP-16: Rechazar enteros inseguros", () => {

    assert.throws(() => {
        validarCentavos(Number.MAX_SAFE_INTEGER + 1);
    }, RangeError);

});
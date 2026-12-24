// ========================================
// FINTRACK - PRUEBAS AUTOMATIZADAS
// ========================================

const test = require("node:test");
const assert = require("node:assert/strict");

// Importar funciones financieras

const {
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
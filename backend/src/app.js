// ==========================================
// FINTRACK - APLICACIÓN PRINCIPAL
// ==========================================

// Importar funciones financieras
const {
    calcularSaldoTotal,
    calcularSaldoDisponible,
    formatearDinero,
    analizarSaldo
} = require("./finanzas");

// Importar funciones de movimientos
const {
    calcularTotales
} = require("./movimiento");

// ==========================================
// INFORMACIÓN DEL USUARIO
// ==========================================

const usuario = "Alexis Acosta";

// ==========================================
// MOVIMIENTOS FINANCIEROS DE DEMOSTRACIÓN
// ==========================================

const movimientos = [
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

// ==========================================
// PRESENTACIÓN DEL SISTEMA
// ==========================================

console.log("================================");
console.log("            FINTRACK");
console.log("================================");
console.log(`Usuario: ${usuario}`);

// ==========================================
// PROCESAMIENTO FINANCIERO
// ==========================================

try {

    // Calcular y desestructurar los totales
    const {
        totalIngresos: ingresos,
        totalGastos: gastos,
        totalAhorros: ahorros
    } = calcularTotales(movimientos);

    // Calcular el saldo total
    const saldoTotal = calcularSaldoTotal(
        ingresos,
        gastos
    );

    // Calcular el saldo disponible
    const saldoDisponible = calcularSaldoDisponible(
        saldoTotal,
        ahorros
    );

    // Analizar el estado financiero
    const estado = analizarSaldo(saldoDisponible);

    // ==========================================
    // RESUMEN FINANCIERO
    // ==========================================

    console.log(`Movimientos registrados: ${movimientos.length}`);
    console.log(`Ingresos: ${formatearDinero(ingresos)}`);
    console.log(`Gastos: ${formatearDinero(gastos)}`);
    console.log(`Ahorros: ${formatearDinero(ahorros)}`);
    console.log(`Saldo total: ${formatearDinero(saldoTotal)}`);
    console.log(`Saldo disponible: ${formatearDinero(saldoDisponible)}`);

    // ==========================================
    // ANÁLISIS FINANCIERO
    // ==========================================

    console.log("================================");
    console.log("ANÁLISIS FINANCIERO");
    console.log("================================");

    console.log(`Estado: ${estado}`);

    if (saldoDisponible > 0) {

        console.log("Tienes dinero disponible.");

    } else if (saldoDisponible === 0) {

        console.log("No tienes dinero disponible sin asignar.");

    } else {

        console.log("Tus gastos y reservas superan tus ingresos.");

    }

    // ==========================================
    // MANEJO DE EXCEPCIONES
    // ==========================================

} catch (error) {

    if (error instanceof TypeError || error instanceof RangeError) {

        console.error("================================");
        console.error("ERROR DE VALIDACIÓN");
        console.error("================================");
        console.error(`Tipo: ${error.name}`);
        console.error(`Mensaje: ${error.message}`);
        console.error("Verifica los datos introducidos.");

        // Indicar que ocurrió un error
        process.exitCode = 1;

    } else {

        // Propagar errores inesperados
        throw error;

    }

    // ==========================================
    // FINALIZACIÓN DEL PROCESAMIENTO
    // ==========================================

} finally {

    console.log("================================");
    console.log("Procesamiento finalizado.");
    console.log("================================");

}
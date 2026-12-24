# FinTrack — Reglas de negocio

## 1. Información general

| Campo | Descripción |
|---|---|
| Proyecto | FinTrack |
| Versión | 0.1 |
| Autor | Alexis Acosta |
| Estado | En planificación |

## 2. Introducción

Las reglas de negocio establecen las condiciones,
restricciones y operaciones que determinan el
comportamiento del sistema FinTrack.

Su implementación permitirá mantener la coherencia,
integridad y precisión de la información financiera.

## 3. Gestión de usuarios

| ID | Regla de negocio |
|---|---|
| RN-12 | Cada usuario debe tener un correo electrónico único. |
| RN-13 | El usuario debe autenticarse para acceder a sus datos financieros. |
| RN-14 | Cada usuario solamente podrá consultar y modificar sus propios datos. |
| RN-15 | El cierre de sesión deberá invalidar la sesión activa. |

## 4. Gestión de movimientos financieros

| ID | Regla de negocio |
|---|---|
| RN-01 | Todo importe debe ser superior a cero. |
| RN-02 | Cada movimiento debe pertenecer a un usuario. |
| RN-03 | Cada movimiento debe tener una fecha válida. |
| RN-04 | Los ingresos incrementan el saldo total. |
| RN-05 | Los gastos disminuyen el saldo total. |
| RN-07 | Los importes monetarios admitirán un máximo de dos decimales. |
| RN-08 | Cada movimiento debe tener una categoría válida. |
| RN-09 | La eliminación de un movimiento requiere confirmación. |
| RN-11 | Un gasto superior al saldo disponible generará una advertencia y requerirá confirmación. |
| RN-16 | La edición de un movimiento deberá recalcular los saldos afectados. |
| RN-17 | La eliminación de un movimiento deberá recalcular los saldos afectados. |

## 5. Distribución de ingresos

| ID | Regla de negocio |
|---|---|
| RN-06 | La suma de los porcentajes asignados no podrá superar el 100%. |
| RN-18 | Ningún porcentaje podrá ser negativo. |
| RN-19 | Los porcentajes serán configurables por el usuario. |
| RN-20 | El dinero no distribuido permanecerá sin asignar. |
| RN-21 | Las reservas de dinero no se contabilizarán como gastos. |
| RN-22 | El sistema evitará diferencias monetarias por redondeo al distribuir los ingresos. |

## 6. Gestión de presupuestos

| ID | Regla de negocio |
|---|---|
| RN-23 | Todo presupuesto debe tener un importe superior a cero. |
| RN-24 | Cada presupuesto deberá tener una categoría y un período. |
| RN-25 | El consumo del presupuesto se calculará mediante los gastos de su categoría y período. |
| RN-26 | El sistema identificará los presupuestos excedidos. |
| RN-27 | Crear un presupuesto no modificará el saldo total ni el disponible. |

## 7. Conciencia financiera

| ID | Regla de negocio |
|---|---|
| RN-10 | La identificación de una compra impulsiva será voluntaria. |
| RN-28 | Solamente los gastos podrán clasificarse como compras impulsivas. |
| RN-29 | El usuario podrá modificar la clasificación de sus gastos. |
| RN-30 | Los indicadores de compras impulsivas utilizarán los gastos del período seleccionado. |
| RN-31 | Cuando no existan gastos, el porcentaje de compras impulsivas se mostrará como no aplicable. |

## 8. Fórmulas financieras

### 8.1 Saldo total

Saldo total = Total de ingresos - Total de gastos

### 8.2 Saldo disponible

Saldo disponible = Saldo total - Reservas vigentes

### 8.3 Distribución porcentual

Importe asignado = Ingreso × Porcentaje / 100

### 8.4 Presupuesto restante

Presupuesto restante = Presupuesto inicial - Gastos asociados

### 8.5 Porcentaje de presupuesto consumido

Porcentaje consumido = Gastos asociados / Presupuesto inicial × 100

### 8.6 Porcentaje de compras impulsivas

Porcentaje impulsivo = Importe de compras impulsivas / Total de gastos × 100

Esta fórmula se aplicará únicamente cuando el total
de gastos sea superior a cero.

## 9. Consideraciones generales

- La moneda inicial del sistema será el balboa panameño (B/.).
- Los cálculos monetarios deberán conservar la precisión
  hasta los centavos.
- Los datos financieros serán independientes para cada usuario.
- Los registros financieros se realizarán manualmente.
- Los presupuestos representan límites de planificación.
- Las reservas representan dinero apartado para un propósito.
- El sistema no realizará transferencias bancarias.
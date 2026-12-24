# FinTrack — Historias de usuario

## 1. Información general

| Campo | Descripción |
|---|---|
| Proyecto | FinTrack |
| Versión | 0.1 |
| Autor | Alexis Acosta |
| Estado | En planificación |

## 2. Introducción

Este documento describe las funcionalidades de FinTrack
desde la perspectiva del usuario final, estableciendo
los beneficios esperados y los criterios de aceptación
que permitirán comprobar su correcto funcionamiento.

---

## HU-01 — Registro de usuarios

**Como** nuevo usuario,

**quiero** crear una cuenta personal,

**para** administrar mis finanzas de manera privada
y organizada.

- **Prioridad:** Alta.
- **Requisitos relacionados:** RF-01, RNF-01 y RNF-02.

### Criterios de aceptación

- El sistema debe solicitar nombre, correo y contraseña.
- El correo electrónico debe tener un formato válido.
- No se deben permitir correos duplicados.
- La contraseña debe almacenarse mediante un hash seguro.
- El sistema debe confirmar el registro exitoso.

### Escenario de éxito

- **Dado** que el usuario no posee una cuenta.
- **Cuando** completa correctamente el formulario.
- **Entonces** el sistema registra al usuario y confirma la creación de su cuenta.

### Escenario de error

- **Dado** que el correo electrónico ya está registrado.
- **Cuando** el usuario intenta crear otra cuenta con ese correo.
- **Entonces** el sistema rechaza el registro sin crear una cuenta duplicada.

---

## HU-02 — Registro de ingresos

**Como** usuario autenticado,

**quiero** registrar mis ingresos,

**para** conocer cuánto dinero recibo y mantener
un historial financiero organizado.

- **Prioridad:** Alta.
- **Requisitos relacionados:** RF-04, RF-09 y RF-10.

### Criterios de aceptación

- El importe debe ser mayor que cero.
- El movimiento debe tener una fecha.
- El movimiento debe tener una categoría.
- El ingreso debe asociarse al usuario autenticado.
- El saldo debe actualizarse automáticamente.
- El movimiento debe aparecer en el historial.

### Escenario de éxito

- **Dado** que el usuario tiene un saldo de B/.0.00.
- **Cuando** registra un ingreso válido de B/.200.00.
- **Entonces** el saldo total se actualiza a B/.200.00.

### Escenario de error

- **Dado** que el usuario desea registrar un ingreso.
- **Cuando** introduce un importe negativo.
- **Entonces** el sistema rechaza el movimiento y conserva el saldo anterior.

---

## HU-03 — Registro de gastos

**Como** usuario autenticado,

**quiero** registrar mis gastos,

**para** comprender en qué utilizo mi dinero
y mejorar mis hábitos financieros.

- **Prioridad:** Alta.
- **Requisitos relacionados:** RF-05, RF-09, RF-10 y RF-14.

### Criterios de aceptación

- El importe debe ser mayor que cero.
- El usuario debe seleccionar una categoría.
- El movimiento debe tener una fecha.
- El usuario podrá identificar una compra impulsiva.
- El gasto debe descontarse del saldo total.
- El sistema debe actualizar el historial de movimientos.

### Escenario de éxito

- **Dado** que el usuario tiene un saldo de B/.200.00.
- **Cuando** registra un gasto válido de B/.35.50.
- **Entonces** el sistema actualiza el saldo total a B/.164.50.

### Escenario de error

- **Dado** que el usuario desea registrar un gasto.
- **Cuando** introduce un importe de B/.0.00.
- **Entonces** el sistema rechaza el registro y conserva el saldo anterior.

---

## HU-04 — Consulta del saldo disponible

**Como** usuario autenticado,

**quiero** consultar mi saldo total y disponible,

**para** conocer cuánto dinero tengo y cuánto
puedo utilizar sin afectar mis reservas.

- **Prioridad:** Alta.
- **Requisitos relacionados:** RF-04, RF-05, RF-10 y RF-13.

### Criterios de aceptación

- El sistema debe calcular el saldo total automáticamente.
- El sistema debe descontar las reservas del saldo disponible.
- Los importes deben mostrarse con dos decimales.
- El saldo debe actualizarse después de cada movimiento.
- Cada usuario solamente podrá consultar sus propios saldos.

### Escenario de éxito

- **Dado** que el usuario tiene ingresos de B/.500.00,
  gastos de B/.150.00 y reservas de B/.100.00.
- **Cuando** consulta su información financiera.
- **Entonces** el sistema muestra un saldo total de
  B/.350.00 y un saldo disponible de B/.250.00.

### Escenario de error

- **Dado** que existe un problema al consultar los movimientos.
- **Cuando** el usuario intenta visualizar su saldo.
- **Entonces** el sistema informa que no pudo recuperar
  la información y evita mostrar un saldo incorrecto.

---

## HU-05 — Clasificación de movimientos

**Como** usuario autenticado,

**quiero** clasificar mis ingresos y gastos por categorías,

**para** identificar el origen y destino de mi dinero.

- **Prioridad:** Alta.
- **Requisitos relacionados:** RF-04, RF-05 y RF-09.

### Criterios de aceptación

- El sistema debe mostrar las categorías disponibles.
- Cada movimiento debe tener una categoría válida.
- Las categorías deben corresponder al tipo de movimiento.
- El usuario podrá modificar la categoría de un movimiento.

### Escenario de éxito

- **Dado** que el usuario desea registrar un gasto.
- **Cuando** selecciona la categoría Alimentación y guarda
  un movimiento válido.
- **Entonces** el sistema registra el gasto bajo esa categoría.

### Escenario de error

- **Dado** que el usuario está registrando un movimiento.
- **Cuando** intenta guardarlo sin seleccionar una categoría.
- **Entonces** el sistema solicita completar el campo obligatorio.

---

## HU-06 — Administración de presupuestos

**Como** usuario autenticado,

**quiero** establecer presupuestos por categoría,

**para** organizar mis gastos y controlar mis hábitos
de consumo.

- **Prioridad:** Alta.
- **Requisitos relacionados:** RF-09 y RF-12.

### Criterios de aceptación

- El usuario podrá establecer un presupuesto por categoría.
- El presupuesto deberá tener un importe superior a cero.
- El usuario podrá seleccionar el período del presupuesto.
- El sistema calculará el importe consumido y restante.
- El sistema identificará los presupuestos excedidos.

### Escenario de éxito

- **Dado** que el usuario establece un presupuesto de
  B/.100.00 para alimentación.
- **Cuando** registra gastos de alimentación por B/.40.00
  durante el período establecido.
- **Entonces** el sistema muestra un consumo del 40%
  y un presupuesto restante de B/.60.00.

### Escenario de error

- **Dado** que el usuario está creando un presupuesto.
- **Cuando** introduce un importe negativo.
- **Entonces** el sistema rechaza la operación y solicita
  un importe válido.

---

## HU-07 — Distribución de ingresos

**Como** usuario autenticado,

**quiero** distribuir mis ingresos mediante porcentajes
personalizados,

**para** asignar un propósito a cada parte de mi dinero.

- **Prioridad:** Alta.
- **Requisitos relacionados:** RF-10 y RF-13.

### Criterios de aceptación

- El usuario podrá establecer porcentajes personalizados.
- Ningún porcentaje podrá ser inferior a cero.
- La suma de los porcentajes no podrá superar el 100%.
- El sistema calculará los importes correspondientes.
- El sistema mostrará el dinero pendiente de asignación.
- Las reservas no se contabilizarán como gastos.

### Escenario de éxito

- **Dado** que el usuario registra un ingreso de B/.200.00.
- **Cuando** asigna el 50% a gastos previstos, el 30%
  a ahorros y el 20% a otros objetivos.
- **Entonces** el sistema calcula respectivamente
  B/.100.00, B/.60.00 y B/.40.00.

### Escenario de error

- **Dado** que el usuario está distribuyendo sus ingresos.
- **Cuando** introduce porcentajes cuya suma supera el 100%.
- **Entonces** el sistema rechaza la distribución y solicita
  corregir los porcentajes.

---

## HU-08 — Visualización de indicadores financieros

**Como** usuario autenticado,

**quiero** visualizar gráficos e indicadores financieros,

**para** comprender fácilmente mi situación económica
y evaluar mis hábitos de consumo.

- **Prioridad:** Alta.
- **Requisitos relacionados:** RF-08, RF-10, RF-11 y RF-15.

### Criterios de aceptación

- El sistema mostrará el total de ingresos.
- El sistema mostrará el total de gastos.
- El sistema mostrará el saldo disponible.
- El sistema mostrará gráficos de gastos por categoría.
- El usuario podrá seleccionar un período de consulta.
- Los indicadores deberán corresponder al período seleccionado.

### Escenario de éxito

- **Dado** que el usuario tiene movimientos registrados.
- **Cuando** accede al panel financiero.
- **Entonces** el sistema presenta los indicadores y
  gráficos correspondientes a sus movimientos.

### Escenario sin movimientos

- **Dado** que el usuario no tiene movimientos registrados.
- **Cuando** accede al panel financiero.
- **Entonces** el sistema muestra los importes en cero
  e informa que todavía no existen movimientos.

 ---

## HU-09 — Inicio de sesión

**Como** usuario registrado,

**quiero** iniciar sesión con mis credenciales,

**para** acceder de forma segura a mi información financiera.

- **Prioridad:** Alta.
- **Requisitos relacionados:** RF-02, RNF-01 y RNF-02.

### Criterios de aceptación

- El usuario debe introducir su correo y contraseña.
- El sistema debe validar las credenciales.
- El sistema debe establecer una sesión autenticada.
- El usuario debe acceder a su panel financiero.
- Las credenciales incorrectas deben generar un mensaje
  de error genérico.

### Escenario de éxito

- **Dado** que el usuario posee una cuenta registrada.
- **Cuando** introduce correctamente sus credenciales.
- **Entonces** el sistema permite el acceso al panel financiero.

### Escenario de error

- **Dado** que el usuario intenta iniciar sesión.
- **Cuando** introduce credenciales incorrectas.
- **Entonces** el sistema rechaza el acceso y muestra
  un mensaje de error.

---

## HU-10 — Cierre de sesión

**Como** usuario autenticado,

**quiero** cerrar mi sesión,

**para** proteger mi información financiera cuando termine
de utilizar la aplicación.

- **Prioridad:** Alta.
- **Requisitos relacionados:** RF-03 y RNF-02.

### Criterios de aceptación

- El sistema debe permitir cerrar la sesión activa.
- La sesión debe quedar invalidada en el servidor.
- El usuario debe regresar a la pantalla de inicio de sesión.
- Las funcionalidades privadas deben requerir
  una nueva autenticación.

### Escenario de éxito

- **Dado** que el usuario tiene una sesión activa.
- **Cuando** selecciona la opción de cerrar sesión.
- **Entonces** el sistema finaliza la sesión y restringe
  el acceso a la información privada.

---

## HU-11 — Edición de movimientos

**Como** usuario autenticado,

**quiero** modificar mis movimientos financieros,

**para** corregir errores en los registros realizados.

- **Prioridad:** Alta.
- **Requisitos relacionados:** RF-06, RF-09 y RF-10.

### Criterios de aceptación

- El usuario podrá modificar sus propios movimientos.
- El sistema deberá validar los nuevos datos.
- El saldo deberá recalcularse automáticamente.
- Los indicadores afectados deberán actualizarse.
- El sistema conservará el registro anterior si la
  modificación no es válida.

### Escenario de éxito

- **Dado** que existe un gasto registrado de B/.50.00.
- **Cuando** el usuario modifica el importe a B/.30.00.
- **Entonces** el sistema actualiza el movimiento
  e incrementa el saldo total en B/.20.00.

### Escenario de error

- **Dado** que el usuario está editando un movimiento.
- **Cuando** introduce un importe negativo.
- **Entonces** el sistema rechaza la modificación
  y conserva los datos anteriores.

---

## HU-12 — Eliminación de movimientos

**Como** usuario autenticado,

**quiero** eliminar movimientos registrados incorrectamente,

**para** mantener actualizada mi información financiera.

- **Prioridad:** Alta.
- **Requisitos relacionados:** RF-07 y RF-10.

### Criterios de aceptación

- El usuario solamente podrá eliminar sus propios movimientos.
- El sistema deberá solicitar confirmación.
- El usuario podrá cancelar la operación.
- El saldo y los indicadores deberán recalcularse
  después de la eliminación.

### Escenario de éxito

- **Dado** que existe un gasto registrado de B/.25.00.
- **Cuando** el usuario confirma su eliminación.
- **Entonces** el sistema elimina el movimiento
  e incrementa el saldo total en B/.25.00.

### Escenario de cancelación

- **Dado** que el sistema solicita confirmar la eliminación.
- **Cuando** el usuario cancela la operación.
- **Entonces** el movimiento permanece registrado
  y el saldo no cambia.

---

## HU-13 — Historial de movimientos

**Como** usuario autenticado,

**quiero** consultar el historial de mis movimientos,

**para** conocer el comportamiento de mis finanzas
a lo largo del tiempo.

- **Prioridad:** Alta.
- **Requisitos relacionados:** RF-08 y RF-15.

### Criterios de aceptación

- El sistema mostrará los movimientos del usuario.
- Los movimientos se ordenarán inicialmente por fecha
  descendente.
- El usuario podrá filtrar por período y categoría.
- Cada registro mostrará fecha, tipo, categoría e importe.
- El sistema indicará cuando no existan resultados.

### Escenario de éxito

- **Dado** que el usuario tiene movimientos registrados.
- **Cuando** selecciona un período de consulta.
- **Entonces** el sistema muestra únicamente los movimientos
  correspondientes al período seleccionado.

### Escenario sin resultados

- **Dado** que el usuario aplica un filtro.
- **Cuando** no existen movimientos que coincidan.
- **Entonces** el sistema informa que no se encontraron
  resultados.

---

## HU-14 — Identificación de compras impulsivas

**Como** usuario autenticado,

**quiero** identificar voluntariamente mis compras impulsivas,

**para** comprender mis hábitos de consumo y desarrollar
una mayor conciencia financiera.

- **Prioridad:** Alta.
- **Requisitos relacionados:** RF-05, RF-11 y RF-14.

### Criterios de aceptación

- El usuario podrá marcar un gasto como compra impulsiva.
- La clasificación será voluntaria.
- El usuario podrá modificar posteriormente la clasificación.
- El sistema calculará el importe de las compras impulsivas.
- El sistema mostrará su porcentaje respecto al total
  de gastos del período.
- La clasificación no modificará el importe del movimiento.

### Escenario de éxito

- **Dado** que el usuario registra un gasto de B/.20.00.
- **Cuando** identifica el gasto como una compra impulsiva.
- **Entonces** el sistema almacena la clasificación
  y actualiza los indicadores correspondientes.

### Escenario sin clasificación

- **Dado** que el usuario registra un gasto válido.
- **Cuando** decide no clasificarlo como impulsivo.
- **Entonces** el sistema permite guardar el movimiento
  sin exigir dicha clasificación. 
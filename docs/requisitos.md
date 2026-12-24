# FinTrack — Especificación de requisitos de software

## 1. Información general

| Campo | Descripción |
|---|---|
| Proyecto | FinTrack |
| Versión del documento | 0.1 |
| Autor | Alexis Acosta |
| Tipo de sistema | Aplicación web Full Stack |
| Estado | En planificación |
| Idioma | Español |

## 2. Introducción

FinTrack es una aplicación web orientada a la gestión
de las finanzas personales, diseñada para ayudar a los
usuarios a comprender, organizar y controlar el uso
de sus recursos económicos.

El proyecto busca fomentar la conciencia financiera,
la planificación y la toma de decisiones responsables
mediante una interfaz accesible e interactiva.

## 3. Planteamiento del problema

Muchas personas presentan dificultades para identificar
en qué utilizan su dinero, controlar sus gastos impulsivos
y establecer una planificación financiera.

La falta de registros organizados dificulta conocer
el saldo disponible, identificar hábitos de consumo
y evaluar el cumplimiento de objetivos financieros.

## 4. Objetivo general

Desarrollar una aplicación web que permita gestionar
las finanzas personales mediante el registro, clasificación
y análisis de los movimientos financieros, promoviendo
una administración consciente del dinero.

## 5. Objetivos específicos

- Registrar los ingresos y gastos de los usuarios.
- Clasificar los movimientos financieros por categorías.
- Calcular automáticamente el saldo disponible.
- Facilitar la creación de presupuestos personalizados.
- Permitir la distribución de ingresos mediante porcentajes.
- Identificar patrones de gastos impulsivos.
- Visualizar información financiera mediante gráficos.
- Proteger la información personal de cada usuario.

## 6. Público objetivo

- Personas que desean mejorar sus hábitos financieros.
- Personas que realizan compras impulsivas.
- Estudiantes universitarios.
- Trabajadores con ingresos semanales, quincenales o mensuales.
- Personas interesadas en organizar sus finanzas personales.

## 7. Requisitos funcionales

Los requisitos funcionales describen las operaciones
que el sistema deberá permitir a sus usuarios.

### 7.1 Gestión de usuarios

| ID | Requisito | Prioridad |
|---|---|---|
| RF-01 | Registrar nuevos usuarios. | Alta |
| RF-02 | Permitir el inicio de sesión. | Alta |
| RF-03 | Permitir el cierre de sesión. | Alta |

### 7.2 Gestión de movimientos financieros

| ID | Requisito | Prioridad |
|---|---|---|
| RF-04 | Registrar ingresos. | Alta |
| RF-05 | Registrar gastos. | Alta |
| RF-06 | Editar movimientos registrados. | Alta |
| RF-07 | Eliminar movimientos previa confirmación. | Alta |
| RF-08 | Consultar el historial de movimientos. | Alta |
| RF-09 | Clasificar movimientos por categorías. | Alta |
| RF-10 | Calcular automáticamente el saldo disponible. | Alta |

### 7.3 Planificación financiera

| ID | Requisito | Prioridad |
|---|---|---|
| RF-11 | Visualizar indicadores y gráficos financieros. | Alta |
| RF-12 | Crear y modificar presupuestos. | Alta |
| RF-13 | Distribuir ingresos mediante porcentajes configurables. | Alta |
| RF-14 | Permitir identificar voluntariamente compras impulsivas. | Alta |
| RF-15 | Filtrar movimientos por fecha y categoría. | Media |

## 8. Requisitos no funcionales

Los requisitos no funcionales establecen las condiciones
de calidad, seguridad, rendimiento y usabilidad del sistema.

| ID | Categoría | Requisito |
|---|---|---|
| RNF-01 | Seguridad | Almacenar las contraseñas mediante un algoritmo de hash seguro con sal individual. |
| RNF-02 | Privacidad | Restringir el acceso de cada usuario a sus propios datos. |
| RNF-03 | Rendimiento | Responder en menos de dos segundos en las operaciones habituales bajo condiciones de prueba definidas. |
| RNF-04 | Usabilidad | Permitir registrar un gasto en un máximo de 30 segundos durante las pruebas de usuario. |
| RNF-05 | Adaptabilidad | Permitir el uso desde computadoras, tabletas y celulares. |
| RNF-06 | Integridad | Impedir el registro de movimientos con campos obligatorios incompletos. |
| RNF-07 | Mantenibilidad | Mantener una estructura modular y documentada. |
| RNF-08 | Compatibilidad | Funcionar en Chrome, Firefox y Edge. |
| RNF-09 | Precisión | Garantizar cálculos monetarios exactos hasta los centavos. |
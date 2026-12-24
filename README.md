# FinTrack

### Dale un propósito a tu dinero.

![Estado](https://img.shields.io/badge/Estado-En_desarrollo-orange?style=for-the-badge)
![Versión](https://img.shields.io/badge/Versión-0.2.0-blue?style=for-the-badge)
![Pruebas](https://img.shields.io/badge/Pruebas-16_aprobadas-brightgreen?style=for-the-badge)
![Node.js](https://img.shields.io/badge/Node.js-26.15.0-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)

## Descripción

FinTrack es una aplicación web de gestión de finanzas
personales orientada a desarrollar hábitos financieros
responsables mediante el registro, organización y análisis
de ingresos y gastos.

El proyecto busca facilitar la toma de decisiones,
fortalecer la conciencia financiera y ayudar a los usuarios
a comprender cómo utilizan su dinero.

## Objetivo general

Desarrollar una aplicación web Full Stack que permita
administrar las finanzas personales mediante herramientas
de registro, planificación y visualización financiera.

## Problema que busca resolver

Muchas personas desconocen cómo distribuyen sus ingresos,
qué cantidad de dinero destinan a compras impulsivas
y cuánto tienen realmente disponible.

FinTrack busca proporcionar una herramienta centralizada,
accesible e intuitiva para comprender estos movimientos.

## Funcionalidades previstas

- [ ] Registro e inicio de sesión.
- [ ] Gestión de ingresos y gastos.
- [ ] Clasificación de movimientos.
- [ ] Consulta del saldo disponible.
- [ ] Administración de presupuestos.
- [ ] Distribución porcentual de ingresos.
- [ ] Identificación de compras impulsivas.
- [ ] Panel de indicadores financieros.
- [ ] Historial de movimientos.
- [ ] Filtros por fecha y categoría.

## Tecnologías previstas

### Frontend

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)

### Backend

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)

### Base de datos

![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)

### Herramientas de desarrollo

![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)
![VS Code](https://img.shields.io/badge/VS_Code-007ACC?style=for-the-badge)

## Arquitectura prevista

El sistema utilizará una arquitectura cliente-servidor
con separación de responsabilidades.

```text
Usuario
   |
   v
Frontend (React)
   |
   v
API REST (Node.js + Express)
   |
   v
Base de datos (MySQL)
```

## Estructura del proyecto

```text
FinTrack/
├── backend/
│   └── src/
│       ├── app.js
│       └── finanzas.js
├── database/
├── docs/
│   ├── historias-usuario.md
│   ├── reglas-negocio.md
│   └── requisitos.md
├── frontend/
├── tests/
│   └── finanzas.test.js
├── .gitignore
└── README.md
```

### Responsabilidad de los archivos

| Archivo | Descripción |
|---|---|
| app.js | Ejecución principal y manejo de excepciones. |
| finanzas.js | Lógica financiera, cálculos y validaciones. |
| finanzas.test.js | Pruebas automatizadas del módulo financiero. |
| .gitignore | Exclusión de archivos innecesarios y configuraciones privadas. |

Las carpetas frontend y database están reservadas para
las próximas etapas de desarrollo.

## Documentación técnica

- [Especificación de requisitos](docs/requisitos.md)
- [Historias de usuario](docs/historias-usuario.md)
- [Reglas de negocio](docs/reglas-negocio.md)

## Estado del proyecto

Actualmente FinTrack se encuentra en fase de desarrollo
de su lógica financiera mediante JavaScript y Node.js.

La versión 0.2.0 permite ejecutar cálculos financieros
desde la terminal utilizando datos de demostración.

### Funcionalidades implementadas

- [x] Cálculo del saldo total.
- [x] Cálculo del saldo disponible.
- [x] Formato monetario en balboas.
- [x] Análisis del estado financiero.
- [x] Validación de importes monetarios.
- [x] Validación de enteros seguros.
- [x] Manejo de excepciones.
- [x] Modularización del código.
- [x] Pruebas automatizadas del módulo financiero.

### Funcionalidades pendientes

- [ ] Registro individual de movimientos.
- [ ] Gestión de categorías.
- [ ] Persistencia de información.
- [ ] Base de datos MySQL.
- [ ] API REST.
- [ ] Autenticación de usuarios.
- [ ] Interfaz gráfica con React.
- [ ] Administración de presupuestos.
- [ ] Panel de indicadores financieros.
- [ ] Despliegue de la aplicación.

La aplicación todavía utiliza datos de demostración
y no almacena información financiera real.

## Hoja de ruta

- [x] Identificación del problema.
- [x] Preparación del entorno de desarrollo.
- [x] Creación del repositorio.
- [x] Documentación inicial de requisitos.
- [x] Historias de usuario iniciales.
- [x] Reglas de negocio iniciales.
- [x] Implementación inicial de la lógica financiera.
- [x] Modularización del código.
- [x] Programación defensiva.
- [x] Manejo de excepciones.
- [x] Pruebas automatizadas iniciales.
- [ ] Gestión de movimientos mediante arreglos y objetos.
- [ ] Diseño de la base de datos.
- [ ] Desarrollo de la API REST.
- [ ] Implementación de autenticación.
- [ ] Desarrollo de la interfaz gráfica.
- [ ] Integración del sistema.
- [ ] Pruebas integrales.
- [ ] Despliegue de la aplicación.

## Instalación y ejecución

### Requisitos previos

- Git.
- Node.js (versión probada: 26.15.0).

La versión actual utiliza módulos integrados de Node.js
y no requiere instalar dependencias externas.

### 1. Clonar el repositorio

```bash
git clone https://github.com/alexisacosta-dev/FinTrack.git
```

### 2. Acceder al directorio

```bash
cd FinTrack
```

### 3. Ejecutar la aplicación

```bash
node backend/src/app.js
```

### Resultado esperado

```text
================================
           FINTRACK
================================
Usuario: Alexis Acosta
Ingresos: B/. 200.00
Gastos: B/. 75.00
Ahorros: B/. 50.00
Saldo total: B/. 125.00
Saldo disponible: B/. 75.00
================================
ANÁLISIS FINANCIERO
================================
Estado: Saldo positivo
Tienes dinero disponible.
================================
Procesamiento finalizado.
================================
```

## Pruebas automatizadas

El proyecto utiliza las herramientas nativas de Node.js
para ejecutar pruebas y comprobar los resultados.

- node:test
- node:assert/strict

### Ejecutar las pruebas

```bash
node --test tests/finanzas.test.js
```

### Últimos resultados verificados

| Indicador | Resultado |
|---|---:|
| Pruebas ejecutadas | 16 |
| Pruebas aprobadas | 16 |
| Pruebas fallidas | 0 |
| Pruebas omitidas | 0 |
| Tasa de aprobación | 100% |

La tasa de aprobación corresponde a las pruebas
implementadas y no representa la cobertura total del código.

## Buenas prácticas aplicadas

- Separación de responsabilidades.
- Modularización mediante CommonJS.
- Reutilización de funciones.
- Principio DRY.
- Programación defensiva.
- Manejo de excepciones.
- Representación monetaria mediante centavos enteros.
- Pruebas automatizadas.
- Control de versiones mediante Git.
- Documentación técnica en Markdown.

## Historial de versiones

| Versión | Descripción |
|---|---|
| 0.1.0 | Planificación y documentación inicial. |
| 0.2.0 | Lógica financiera inicial, validaciones y pruebas automatizadas. |

## Autor

**Alexis Acosta**

Estudiante de la Licenciatura en Desarrollo y Gestión
de Software.

Universidad Tecnológica de Panamá.

- País: Panamá
- GitHub: [alexisacosta-dev](https://github.com/alexisacosta-dev)

---

Proyecto personal desarrollado como parte de mi formación
profesional y construcción de mi portafolio de software.

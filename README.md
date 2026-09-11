# Proyecto 2: Katas JavaScript

**Autora:** Andrea Hidalgo  
**Tecnologías:** JavaScript (ES6+), HTML5, CSS3  

---

## 📋 Descripción del Proyecto

Este repositorio contiene la resolución de la batería de katas y ejercicios prácticos de JavaScript correspondientes al Proyecto 2. El objetivo es afianzar los fundamentos del lenguaje, la manipulación avanzada de estructuras de datos, el trabajo con el DOM y el manejo de características modernas de ES6+ y asincronía.

---

## 📁 Estructura del Repositorio

El proyecto se encuentra organizado en tres bloques principales:

```text
Proyecto2_Katas_JavaScript_AndreaHidalgo/
├── ejercicios-basicos-avanzados/
│   ├── ejercicio-01.js
│   ├── ...
│   └── ejercicio-42.js
├── ejercicios-dom/
│   ├── ejercicio-01/
│   ├── ejercicio-02/
│   ├── ejercicio-03/
│   ├── ejercicio-04/
│   └── ejercicio-05/
└── ejercicios-es6-asincronia/
    ├── ejercicio-01.js
    ├── ...
    ├── ejercicio-05/
    ├── ejercicio-08/
    └── ejercicio-09/
```

### 1. Ejercicios Básicos y Avanzados (`ejercicios-basicos-avanzados/`)
Colección de 42 ejercicios prácticos centrados en los fundamentos de JavaScript:
- Declaración y tipado de variables (`let`, `const`).
- Operadores aritméticos, lógicos y de asignación.
- Control de flujo y condicionales (`if`, `else`).
- Estructuras repetitivas y bucles (`for`, `for...of`, `for...in`).
- Funciones, paso de parámetros y valores de retorno.
- Métodos de arrays (`push`, `reverse`, `splice`, `indexOf`, `includes`).
- Manipulación de objetos y agregaciones de datos.

### 2. Manipulación del DOM (`ejercicios-dom/`)
5 ejercicios orientados a la interacción directa con el navegador:
- Selección de elementos mediante `querySelector` y `querySelectorAll`.
- Creación, inserción y eliminación dinámica de nodos del DOM (`createElement`, `appendChild`, `insertBefore`, `remove`).
- Renderizado dinámico de listas, tarjetas e imágenes a partir de datos en memoria.
- Gestión de eventos de usuario (`click`, `focus`, `input`).

### 3. ES6+ y Asincronía (`ejercicios-es6-asincronia/`)
9 ejercicios que profundizan en las características modernas de ECMAScript y programación asíncrona:
- Desestructuración de objetos y arrays (*Destructuring*).
- Operador de propagación (*Spread Operator*).
- Métodos funcionales de arrays: `.map()`, `.filter()` y `.reduce()`.
- Peticiones asíncronas a APIs públicas (REST) mediante `fetch` y `async/await`.
- Integración en tiempo real de datos externos en la interfaz de usuario.

---

## 🚀 Cómo ejecutar los ejercicios

### Scripts de Node.js
Para los ejercicios basados puramente en consola (carpetas `ejercicios-basicos-avanzados` y scripts de `ejercicios-es6-asincronia`):

```bash
# Ejemplo:
node ejercicios-basicos-avanzados/ejercicio-01.js
node ejercicios-es6-asincronia/ejercicio-01.js
```

### Ejercicios de navegador (DOM y APIs)
Para los ejercicios que incluyen `index.html` (dentro de `ejercicios-dom/` y las carpetas interactivas de `ejercicios-es6-asincronia/`):
- Abrir el archivo `index.html` correspondiente directamente en cualquier navegador web, o
- Utilizar la extensión **Live Server** en Visual Studio Code.

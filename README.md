# 🧮 Proyecto: Calculadora Mejor en JavaScript

En este proyecto construirás tu propia calculadora interactiva utilizando JavaScript. El objetivo es poner en práctica los fundamentos del lenguaje que ya conoces: **funciones**, **operaciones matemáticas** y el uso de **`prompt()`** para interactuar con el usuario.

## 🎯 Requisitos previos

Para completar este ejercicio necesitas conocer:

- Variables (`let` o `const`).
- Operadores matemáticos básicos (`+`, `-`, `*`, `/`).
- Creación y llamado de funciones (`function`, parámetros y `return`).
- Entrada y salida de datos (`prompt()`, `alert()` o `console.log()`).
- Condicionales básicos (`if` / `else if` / `else`) para decidir qué función ejecutar. También puede ser con switch.

## 🚀 Instrucciones paso a paso

### Paso 1: Crear las funciones matemáticas

Crea una función independiente para cada operación básica. Cada función debe recibir **dos números como parámetros** y retornar (`return`) el resultado de la operación:

1. `sumar(a, b)`
2. `restar(a, b)`
3. `multiplicar(a, b)`
4. `dividir(a, b)`

> 💡 **Consejo:** Prueba cada función por separado usando `console.log(sumar(5, 3))` para asegurarte de que funcionan bien antes de pasar al siguiente paso.

### Paso 2: Pedir la operación y los números al usuario

Utiliza `prompt()` para interactuar con el usuario y guarda sus respuestas en variables. Necesitarás pedir **tres datos**:

1. **La operación que desea realizar:** Por ejemplo, pregúntale qué operación quiere hacer indicándole las opciones válidas (puede ser escribiendo el símbolo `+`, `-`, `*`, `/` o el nombre `sumar`, `restar`, `multiplicar`, `dividir`).
2. **El primer número.**
3. **El segundo número.**

> ⚠️ **¡Dato muy importante!**
> Todo lo que el usuario escribe en un `prompt()` se guarda como **texto (string)**.
>
> - Para la **operación**, está perfecto que sea texto (por ejemplo, `"+"` o `"sumar"`).
> - Para los **números**, si intentas sumar `"5" + "3"`, JavaScript los juntará y te dará `"53"` en lugar de `8`.
>
> Para evitar esto, convierte los números envolviendo el `prompt()` dentro de `Number()` o `parseFloat()`. Por ejemplo:
>
> ```javascript
> let operacion = prompt("¿Qué operación deseas realizar? (+, -, *, /)");
> let num1 = Number(prompt("Ingresa el primer número:"));
> let num2 = Number(prompt("Ingresa el segundo número:"));
> ```

### Paso 3: Ejecutar la función elegida y mostrar el resultado

Ahora debes conectar la elección del usuario con tus funciones del Paso 1:

1. Usa condicionales (`if` / `else if` / `else`) para verificar qué operación eligió el usuario.
2. Según la opción elegida, llama a la función correspondiente pasándole `num1` y `num2` como argumentos, y guarda el resultado en una variable.
3. Si el usuario escribe una operación que no existe, muéstrale un mensaje indicando que la opción no es válida.
4. Muestra el resultado final al usuario usando `alert()` o `console.log()`.

### Paso 4: Organizar todo en una función principal

Envuelve el flujo de los pasos 2 y 3 dentro de una función principal llamada `iniciarCalculadora()`. De esta manera, tu código quedará ordenado y podrás ejecutar la calculadora simplemente llamando a `iniciarCalculadora()`.

## 🧪 Cómo probar tu proyecto

1. Crea un archivo `index.html` y vincula tu archivo `app.js` usando la etiqueta `<script src="script.js"></script>`.
2. Ejecuta tu archivo `index.html` usando liveserver
3. Si usaste `console.log()`, abre las herramientas de desarrollador (clic derecho -> **Inspeccionar** -> pestaña **Consola**) para ver los resultados.

## 🌟 Retos extra (Opcional)

Si terminaste rápido y quieres un desafío mayor, intenta agregar lo siguiente:

- [x] **Evitar división por cero:** En tu función `dividir`, muestra un mensaje de error si el segundo número es `0`.
- [x] **Nuevas operaciones:** Crea funciones para calcular potencias (`**`) o el residuo de una división (`%`) y agrégalas al menú del `prompt()`.
- [x] **Mensajes amigables:** Usa _template literals_ (comillas invertidas `` ` ``) para mostrar resultados más claros, como: `` `El resultado de ${num1} ${operacion} ${num2} es ${resultado}` ``.

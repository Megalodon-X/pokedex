# 🔴 Pokédex Interactiva (Vanilla JS)

Una aplicación web ligera que consume la [PokéAPI](https://pokeapi.co/) para buscar y visualizar información de Pokémon. Incluye renderizado dinámico, reproducción de audio y un sistema personalizado de manejo de errores.

**Ver el proyecto en vivo:** [PEGA TU LINK DE GITHUB PAGES AQUÍ]

## 🚀 Características Principales
* **Búsqueda Asíncrona:** Consumo de datos en tiempo real mediante `async/await` y la API `fetch`.
* **UI Dinámica:** La interfaz actualiza sus estilos y colores automáticamente leyendo el array de "Tipos" del JSON recibido.
* **Multimedia:** Implementación del objeto genérico `Audio` de JavaScript para reproducir el rugido del personaje (limitado al 20% de volumen para mejor UX).
* **Manejo de Errores (Easter Egg):** Si la consulta a la API falla (Error 404), el bloque `try/catch` intercepta el fallo y activa un "Protocolo MissingNo", renderizando una tarjeta estilo glitch en lugar de romper la aplicación.

## 🛠️ Tecnologías y Conceptos
* HTML5 y CSS3 (Animaciones por Keyframes).
* JavaScript Vanilla.
* Manipulación directa del DOM y Event Listeners.

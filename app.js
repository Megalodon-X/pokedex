// Le ponemos "async" adelante a la función para avisar que vamos a pedir cosas a internet
async function buscarPokemon() {
    
    // 1. Agarramos lo que el usuario escribió en la cajita
    // Usamos ".value" en vez de ".innerText" porque es una caja de texto (input)
    let inputUsuario = document.getElementById("buscador").value;

    // EL PATOVICA DE LA CAJA VACÍA
    if (inputUsuario === "") {
        alert("¡Escribí un Pokémon, no soy adivino! 🔮");
        return;
    }

    // A la API no le gustan las mayúsculas. Pasamos todo a minúsculas ("Pikachu" -> "pikachu")
    let pokemonBuscado = inputUsuario.toLowerCase();

    // 2. EL LLAMADO A LA COCINA (TRY / CATCH)
    // "try" significa: intentá hacer esto...
    try {
        // Le decimos al mozo que vaya a esta dirección y AWAIT (esperamos) a que vuelva
        let respuesta = await fetch("https://pokeapi.co/api/v2/pokemon/" + pokemonBuscado);
        
        // El mozo nos trae la comida cruda, la transformamos a un formato que JS entienda (JSON)
        let datos = await respuesta.json(); 

        // --- INICIO DE LA INYECCIÓN EN PANTALLA ---
        
        // 1. Extraemos los datos de las cajitas del JSON
        let nombre = datos.name.toUpperCase(); // Lo ponemos en MAYÚSCULAS para que quede pro
        let numero = datos.id;
        let foto = datos.sprites.front_default;
        
        // El tipo de Pokémon está metido en varias cajas (datos -> types -> caja 0 -> type -> name)
        let tipo = datos.types[0].type.name.toUpperCase();
        // --- EL DICCIONARIO ALIENÍGENA ---
        let traductor = {
            "FIRE": "FUEGO 🔥",
            "WATER": "AGUA 💧",
            "GRASS": "PLANTA 🌿",
            "ELECTRIC": "ELÉCTRICO ⚡",
            "NORMAL": "NORMAL ⛺",
            "POISON": "VENENO ☠️",
            "BUG": "BICHO 🐛",
            // (Podés agregar más tipos acá si querés)
        };

        // Le pedimos al traductor que busque la palabra. 
        // Si no la encuentra (ej: fantasma), deja la original (tipo).
        tipo = traductor[tipo] || tipo;
        // --- INICIO DE ESTADÍSTICAS ---
        // Sacamos los números de las cajas fuertes del JSON
        let vida = datos.stats[0].base_stat;
        let ataque = datos.stats[1].base_stat;
        let defensa = datos.stats[2].base_stat;

        // Los inyectamos en nuestro HTML
        document.getElementById("hp-poke").innerText = "❤️ HP: " + vida;
        document.getElementById("ataque-poke").innerText = "⚔️ Ataque: " + ataque;
        document.getElementById("defensa-poke").innerText = "🛡️ Defensa: " + defensa;
        // --- FIN DE ESTADÍSTICAS ---
        // 2. Hackeamos el HTML (El DOM) como hacíamos en el juego anterior
        document.getElementById("nombre-poke").innerText = nombre + " (#" + numero + ")";
        document.getElementById("foto-poke").src = foto;
        document.getElementById("tipo-poke").innerText = "Tipo: " + tipo;
        // --- INICIO DE COLORES DINÁMICOS ---
        let tarjeta = document.getElementById("pantalla-pokemon");
        
        if (tipo === "FUEGO 🔥") {
            tarjeta.style.backgroundColor = "#ff7402"; // Naranja fuego
            tarjeta.style.color = "white"; // Letras blancas para que se lean bien
        } else if (tipo === "AGUA 💧") {
            tarjeta.style.backgroundColor = "#3399ff"; // Azul agua
            tarjeta.style.color = "white";
        } else if (tipo === "PLANTA 🌿") {
            tarjeta.style.backgroundColor = "#42b74d"; // Verde planta
            tarjeta.style.color = "white";
        } else if (tipo === "ELÉCTRICO ⚡") {
            tarjeta.style.backgroundColor = "#f4d23c"; // Amarillo eléctrico
            tarjeta.style.color = "black"; // Letras negras porque el amarillo es clarito
        } else {
            // El Patovica de los colores: Si es bicho, roca, fantasma, etc... lo dejamos blanco
            tarjeta.style.backgroundColor = "white"; 
            tarjeta.style.color = "black";
        }
        // --- FIN DE COLORES DINÁMICOS ---
                // --- INICIO DEL TOQUE DE VARITA MÁGICA ---
        // 1. Le sacamos la animación anterior por si acaso
        tarjeta.classList.remove("animacion-entrada");
        
        // 2. Un truquito de hacker para reiniciar la animación (Obligamos al navegador a redibujar)
        void tarjeta.offsetWidth; 
        
        // 3. Le volvemos a poner la varita mágica
        tarjeta.classList.add("animacion-entrada");
        // --- FIN DE LA MAGIA ---

        // Sacamos el link del rugido desde la API
        let rugido = new Audio(datos.cries.latest);
        
        // EL SILENCIADOR: 0.2 es el 20% de volumen. (1.0 es el 100%)
        rugido.volume = 0.2; 
        
        // ¡Le damos play sin despertar a los vecinos!
        rugido.play();
        
        // --- FIN DE LA INYECCIÓN ---

    } catch (error) {
        // --- INICIO DEL PROTOCOLO MISSINGNO (Error 404) ---
        let tarjeta = document.getElementById("pantalla-pokemon");
        
        // 1. Pintamos la tarjeta de negro/gris simulando un sistema roto
        tarjeta.style.backgroundColor = "#111111";
        tarjeta.style.color = "#00ff00"; // Letras color verde hacker
        
        // 2. Inyectamos los datos corruptos en el HTML
        document.getElementById("nombre-poke").innerText = "MissingNo. (#???)";
        document.getElementById("tipo-poke").innerText = "Tipo: GLITCH FATAL";
        // Corrompemos las estadísticas
        document.getElementById("hp-poke").innerText = "❤️ HP: ERROR";
        document.getElementById("ataque-poke").innerText = "⚔️ Ataque: 9999";
        document.getElementById("defensa-poke").innerText = "🛡️ Defensa: NaN";
        // 3. La foto del glitch (usamos un link directo a la imagen oficial de Wikipedia)
        document.getElementById("foto-poke").src = "https://upload.wikimedia.org/wikipedia/commons/3/3b/MissingNo.svg"; 
        
        // --- FIN DEL PROTOCOLO MISSINGNO ---
    }
}

// --- EL GUARDIA DE SEGURIDAD DEL TECLADO ---
// 1. Agarramos la caja de texto
let cajitaBuscador = document.getElementById("buscador");

// 2. Le ponemos el guardia a escuchar ("keypress" = cuando presionás una tecla)
cajitaBuscador.addEventListener("keypress", function(evento) {
    // Si la tecla que apretaste se llama "Enter"...
    if (evento.key === "Enter") {
        // ...hacemos click en el botón invisiblemente
        buscarPokemon();
    }
});

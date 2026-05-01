const elementoTexto = document.getElementById('texto-mensaje');
const zonaClick = document.getElementById('zona-click');
const flecha = document.getElementById('flecha');

// Lista de mensajes para el Día del Niño
const mensajes = [
    "¡ODAA SEÑORITA!",
    "FELIZ DIA DEL NIÑO, SEÑORITA.",
    "LO PROGRAME MUY TARDE :(",
    "PERO LO HICE CON MUCHO CARIÑO <3",
    "¡ESPERO QUE TE GUSTE! <3",
    "FIN DE LA AVENTURA."
];

let indiceMensaje = 0;
let indiceLetra = 0;
let escribiendo = false;

function escribir() {
    if (indiceLetra < mensajes[indiceMensaje].length) {
        escribiendo = true;
        flecha.classList.add('oculto'); // Escondemos la flecha mientras escribe
        
        elementoTexto.innerHTML += mensajes[indiceMensaje].charAt(indiceLetra);
        indiceLetra++;
        
        setTimeout(escribir, 50); // Velocidad de las letras
    } else {
        escribiendo = false;
        flecha.classList.remove('oculto'); // Mostramos la flecha al terminar
    }
}

zonaClick.addEventListener('click', () => {
    // Si terminó de escribir y aún hay más mensajes...
    if (!escribiendo && indiceMensaje < mensajes.length - 1) {
        indiceMensaje++;
        indiceLetra = 0;
        elementoTexto.innerHTML = "";
        escribir();
    }
});

// Iniciamos el primer mensaje al cargar
escribir("HOLA SEÑORITA");
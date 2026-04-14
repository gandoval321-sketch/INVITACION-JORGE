// --- 1. CONFIGURACIÓN DE BRILLOS Y CONFETI ---
const configuracionBrillos = {
    particles: {
        number: { value: 120, density: { enable: true, value_area: 800 } }, // Aumentamos la cantidad
        // Aquí está la magia de los colores: Dorado, Verde Bandera, Azul, Crema
        color: { value: ["#D4AF37", "#006847", "#4DA6FF", "#FFF8E7"] },
        shape: { 
            type: ["circle", "square"], // Mezclamos círculos (brillos) y cuadrados (confeti)
        },
        opacity: { value: 0.9, random: true, anim: { enable: true, speed: 1, opacity_min: 0.3, sync: false } },
        size: { value: 6, random: true, anim: { enable: true, speed: 3, size_min: 2, sync: false } },
        move: { 
            enable: true, 
            speed: 2, // Velocidad de caída suave
            direction: "bottom", // Caen hacia abajo
            random: true, 
            straight: false, 
            out_mode: "out", 
            bounce: false 
        }
    },
    interactivity: {
        detect_on: "canvas",
        events: { onhover: { enable: false }, onclick: { enable: false }, resize: true }
    },
    retina_detect: true
};

// --- 2. FUNCIÓN DEL SOBRE ANIMADO ---
function abrirInvitacion() {
    // Ocultar estampa instantáneamente al hacer clic
    document.getElementById("sello-boton").classList.add("oculto");
    
    // Ejecutar la animación CSS que levanta la solapa del sobre
    document.getElementById("solapa").classList.add("abierta");
    
    // Preparar el contenido principal para que esté listo detrás usando "flex"
    document.getElementById("contenedor-principal").style.display = "flex";
    
    // Iniciar la música de fondo
    const audio = document.getElementById("miAudio");
    if(audio) {
        audio.play().catch(e => console.log("Audio requiere interacción previa o archivo cancion.mp3 no encontrado"));
    }
    
    // INICIAR LA LLUVIA DE BRILLOS (Justo al abrir)
    document.getElementById("tsparticles").style.opacity = "1";
    if (typeof tsParticles !== 'undefined') {
        tsParticles.load("tsparticles", configuracionBrillos);
    }
    
    // Esperar 800 milisegundos (lo que dura la animación de la solapa)
    // para empezar a desvanecer toda la pantalla de bienvenida.
    setTimeout(function() {
        const pantalla = document.getElementById("pantalla-bienvenida");
        pantalla.style.opacity = "0";
        
        // Eliminar el sobre completamente después de desvanecerse
        setTimeout(function() {
            pantalla.style.display = "none";
        }, 1000); 
        
    }, 800); 
}

// --- 3. LÓGICA DE LA CUENTA REGRESIVA ---
// Define la fecha de tu evento aquí 
const fechaObjetivo = new Date("July 25, 2026 14:15:00").getTime();

const intervalo = setInterval(function() {
    const ahora = new Date().getTime();
    const distancia = fechaObjetivo - ahora;

    // Cálculos matemáticos para días, horas, minutos y segundos
    const dias = Math.floor(distancia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((distancia % (1000 * 60)) / 1000); 

    // Inyectar el código HTML con las 4 cajitas
    const timerElement = document.getElementById("timer");
    if (timerElement) {
        timerElement.innerHTML = `
            <div class="tiempo-box"><span class="numero">${dias}</span><span class="label">Días</span></div>
            <div class="tiempo-box"><span class="numero">${horas}</span><span class="label">Horas</span></div>
            <div class="tiempo-box"><span class="numero">${minutos}</span><span class="label">Mins</span></div>
            <div class="tiempo-box"><span class="numero">${segundos}</span><span class="label">Segs</span></div>
        `;
    }

    if (distancia < 0) {
        clearInterval(intervalo);
        if (timerElement) {
            timerElement.innerHTML = "<h3 style='color: var(--verde-bandera); font-family: sans-serif; font-size: 1.5em;'>¡El gran día ha llegado!</h3>";
        }
    }
}, 1000);
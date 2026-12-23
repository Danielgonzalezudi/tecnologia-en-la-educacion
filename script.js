
/* =====================================
   TECNOLOGIA EN LA EDUCACION
   CUESTIONARIO INTERACTIVO
===================================== */

const preguntas = [

    {
        pregunta: "1. ¿Qué es la tecnología educativa?",

        respuestas: [
            "A. El uso de herramientas digitales para facilitar el aprendizaje.",
            "B. Eliminar los libros y los docentes.",
            "C. Utilizar Internet solamente para entretenimiento."
        ],

        correcta: 0,

        explicacion:
            "La tecnología educativa integra herramientas y recursos digitales para mejorar la enseñanza y el aprendizaje."
    },

    {
        pregunta: "2. ¿Cuál es un beneficio de la tecnología en la educación?",

        respuestas: [
            "A. Evitar que los estudiantes investiguen.",
            "B. Facilitar el acceso a información y recursos educativos.",
            "C. Eliminar el trabajo en equipo."
        ],

        correcta: 1,

        explicacion:
            "La tecnología facilita el acceso a información, materiales educativos y nuevas oportunidades de aprendizaje."
    },

    {
        pregunta: "3. ¿Para qué sirve Google Classroom?",

        respuestas: [
            "A. Para organizar clases, tareas y materiales.",
            "B. Para reparar computadoras.",
            "C. Para crear videojuegos exclusivamente."
        ],

        correcta: 0,

        explicacion:
            "Google Classroom permite gestionar actividades, tareas y materiales escolares."
    },

    {
        pregunta: "4. ¿Cuál es una práctica responsable en Internet?",

        respuestas: [
            "A. Compartir nuestras contraseñas.",
            "B. Publicar información personal sin cuidado.",
            "C. Proteger nuestros datos personales."
        ],

        correcta: 2,

        explicacion:
            "Proteger los datos personales y utilizar contraseñas seguras ayuda a mantener nuestra privacidad."
    },

    {
        pregunta: "5. ¿Qué significa aprendizaje autónomo?",

        respuestas: [
            "A. Depender siempre de otras personas.",
            "B. Aprender por iniciativa propia y asumir responsabilidad.",
            "C. Evitar las actividades educativas."
        ],

        correcta: 1,

        explicacion:
            "El aprendizaje autónomo permite que cada estudiante participe activamente y se responsabilice de su formación."
    }

];

let preguntaActual = 0;
let puntuacion = 0;
let respondida = false;


/* =====================================
   MOSTRAR PREGUNTA
===================================== */

function mostrarPregunta() {

    const contenedor = document.getElementById("pregunta");

    if (!contenedor) return;

    const pregunta = preguntas[preguntaActual];

    respondida = false;

    contenedor.innerHTML = `

        <h3>${pregunta.pregunta}</h3>

        ${pregunta.respuestas.map((respuesta, indice) => `

            <button
                class="respuesta"
                onclick="comprobarRespuesta(${indice})">

                ${respuesta}

            </button>

        `).join("")}

        <p id="resultado"></p>

        <button
            class="boton"
            id="siguiente"
            onclick="siguientePregunta()"
            disabled>

            ${preguntaActual === preguntas.length - 1
                ? "Ver mi resultado"
                : "Siguiente pregunta"}

        </button>

    `;

}


/* =====================================
   COMPROBAR RESPUESTA
===================================== */

function comprobarRespuesta(indice) {

    if (respondida) return;

    respondida = true;

    const pregunta = preguntas[preguntaActual];

    const botones = document.querySelectorAll(".respuesta");

    const resultado = document.getElementById("resultado");

    if (indice === pregunta.correcta) {

        puntuacion++;

        resultado.textContent =
            "¡Excelente! Respuesta correcta. " +
            pregunta.explicacion;

        resultado.style.color = "#16834A";

        botones[indice].style.borderColor = "#16834A";

        botones[indice].style.backgroundColor = "#E2F6E9";

    } else {

        resultado.textContent =
            "Respuesta incorrecta. " +
            pregunta.explicacion;

        resultado.style.color = "#C0392B";

        botones[indice].style.borderColor = "#C0392B";

        botones[indice].style.backgroundColor = "#FCE8E6";

        botones[pregunta.correcta].style.borderColor = "#16834A";

    }

    botones.forEach(boton => {

        boton.disabled = true;

    });

    document.getElementById("siguiente").disabled = false;

}


/* =====================================
   SIGUIENTE PREGUNTA
===================================== */

function siguientePregunta() {

    if (!respondida) return;

    preguntaActual++;

    if (preguntaActual < preguntas.length) {

        mostrarPregunta();

    } else {

        mostrarResultadoFinal();

    }

}


/* =====================================
   RESULTADO FINAL
===================================== */

function mostrarResultadoFinal() {

    const porcentaje =
        (puntuacion / preguntas.length) * 100;

    let mensaje;

    if (porcentaje === 100) {

        mensaje = "¡Excelente! Dominas el tema de tecnología educativa.";

    } else if (porcentaje >= 60) {

        mensaje = "¡Muy bien! Has adquirido buenos conocimientos.";

    } else {

        mensaje = "Continúa aprendiendo. Puedes estudiar nuevamente e intentarlo.";

    }

    document.getElementById("pregunta").innerHTML = `

        <h3>¡Has terminado la evaluación!</h3>

        <p>Tu puntuación es:</p>

        <h2 id="puntuacion-final">
            ${puntuacion} de ${preguntas.length}
        </h2>

        <h3>${porcentaje}%</h3>

        <p>${mensaje}</p>

        <button
            class="boton"
            onclick="reiniciarCuestionario()">

            Volver a intentarlo

        </button>

    `;

}


/* =====================================
   REINICIAR CUESTIONARIO
===================================== */

function reiniciarCuestionario() {

    preguntaActual = 0;

    puntuacion = 0;

    respondida = false;

    mostrarPregunta();

}


/* =====================================
   INICIAR AL CARGAR LA PAGINA
===================================== */

document.addEventListener("DOMContentLoaded", function() {

    mostrarPregunta();

});

class Evento {
    constructor(nombre, fecha, ubicacion, categoria, descripcion, actividades, imagenes) {
        this.nombre = nombre;
        this.fecha = fecha;
        this.ubicacion = ubicacion;
        this.categoria = categoria;
        this.descripcion = descripcion;
        this.actividades = actividades;
        this.imagenes = imagenes;
        this.inscrito = false;
    }

    registrar() { this.inscrito = true; }
    cancelar() { this.inscrito = false; }
}


const eventos = [
    new Evento(
        "Taller de Cocina",
        "05/12/2025",
        "Sala Gourmet",
        "Culinaria",
        "Aprende a preparar recetas deliciosas paso a paso.",
        ["REPOSTERÍA: Aprende a crear postres deliciosos y decorativos, desde tartas hasta galletas gourmet.", "COMIDA INTERNACIONAL: Explora sabores del mundo con platos típicos de distintas culturas.", "SNACKS RÁPIDOS: Descubre recetas fáciles y rápidas para sorprender en cualquier ocasión."],
        ["img/taller de cocina.jpg"]
    ),
    new Evento(
        "Taller de Pintura",
        "08/12/2025",
        "Estudio Artístico",
        "Arte",
        "Explora tu creatividad con pinceles y colores.",
        ["ACUARELA: Aprende a manejar técnicas de agua y color para crear pinturas suaves y expresivas.", "ÓLEO: Experimenta con texturas y capas para lograr obras profundas y realistas.", "DIBUJO RÁPIDO: Mejora tu agilidad visual y tu habilidad para capturar formas en pocos minutos."],
        ["img/taller de pintura.jpg"]
    ),
    new Evento(
        "Conferencia de JS",
        "10/12/2025",
        "Auditorio Digital",
        "Tecnología",
        "Aprende conceptos avanzados de JavaScript.",
        ["VARIABLES: Comprende cómo almacenar y manipular datos en JavaScript de forma eficiente.", "FUNCIONES: Aprende a crear bloques reutilizables de código para simplificar tareas.", "EVENTOS DEL DOM: Conoce cómo responder a acciones del usuario y hacer páginas dinámicas."],
        ["img/taller de js.jpg"]
    ),
    new Evento(
        "Taller de Fotografía",
        "12/12/2025",
        "Sala Creativa",
        "Arte",
        "Captura momentos increíbles con técnicas de fotografía profesional.",
        ["COMPOSICIÓN: Aprende a organizar los elementos en una imagen para lograr fotos impactantes.", "ILUMINACIÓN: Domina el uso de luz natural y artificial para mejorar tus fotografías.", "RETRATO: Descubre técnicas para capturar expresiones y personalidades de manera profesional."],
        ["img/taller de fotografia.jpg"]
    ),
    new Evento(
        "Concierto de Reggaetón",
        "15/12/2025",
        "Estadio Central",
        "Música",
        "Disfruta de los mejores artistas en vivo con un show espectacular.",
        ["ARTISTAS INVITADOS: Disfruta presentaciones exclusivas de cantantes reconocidos del género.", "DJ EN VIVO: Vibra con mezclas únicas creadas especialmente para el evento.", "ANIMACIÓN DE LUCES: Déjate llevar por un espectáculo visual lleno de energía y colores.", "ZONA DE BAILE: Espacio diseñado para que el público disfrute coreografías y movimientos con total libertad.", "EFECTOS ESPECIALES: Momentos épicos con humo, pirotecnia controlada y visuales impactantes.", "AMBIENTE URBANO: Decoración temática que recrea la esencia del reggaetón con colores vibrantes y estilo callejero."],
        ["img/concierto de reggaeton.jpg"]
    ),
    new Evento(
        "Taller de Yoga",
        "17/12/2025",
        "Gimnasio Zen",
        "Bienestar",
        "Relaja tu cuerpo y mente con técnicas de yoga y meditación.",
        ["RESPIRACIÓN: Aprende técnicas que ayudan a reducir el estrés y mejorar la concentración.", "POSTURAS: Practica posiciones diseñadas para fortalecer el cuerpo y mejorar la flexibilidad.", "MEDITACIÓN GUIADA: Relaja la mente mediante ejercicios de enfoque y tranquilidad."],
        ["img/taller de yoga.jpg"]
    ),
    new Evento(
        "Conferencia de Marketing",
        "20/12/2025",
        "Auditorio Empresarial",
        "Negocios",
        "Aprende estrategias modernas de marketing digital.",
        ["REDES SOCIALES: Descubre cómo crear contenido efectivo para aumentar la visibilidad de tu marca.", "PUBLICIDAD ONLINE: Aprende estrategias para llegar a más clientes mediante anuncios digitales.", "BRANDING: Conoce cómo construir una identidad de marca fuerte y reconocida."],
        ["img/conferencia de marketing.jpg"]
    ),
    new Evento(
        "Taller de Baile Urbano",
        "22/12/2025",
        "Sala de Danza",
        "Arte",
        "Diviértete y aprende los pasos de los estilos de baile más populares.",
        ["HIP-HOP: Domina los movimientos básicos y el estilo característico del hip-hop.", "REGGAETÓN: Aprende pasos modernos y enérgicos para coreografías divertidas.", "BREAK DANCE: Practica movimientos dinámicos que combinan fuerza y agilidad."],
        ["img/taller de baile urbano.jpg"]
    ),
    new Evento(
        "Taller de Repostería",
        "24/12/2025",
        "Cocina Central",
        "Culinaria",
        "Endulza tu vida preparando postres increíbles.",
        ["PASTELES: Aprende a preparar bizcochos esponjosos y decoraciones profesionales.", "GALLETAS: Descubre técnicas para crear galletas creativas y llenas de sabor.", "CUPCAKES DECORATIVOS: Diseña cupcakes únicos con coberturas y diseños personalizados.", "POSTRES FRÍOS: Mousses, cheesecakes y delicias que no requieren horno.", "DECORACIÓN PROFESIONAL: Manejo de mangas, boquillas y acabados finos."],
        ["img/taller de reposteria.jpg"]
    ),
    new Evento(
        "Conferencia de Ciencias",
        "28/12/2025",
        "Auditorio Científico",
        "Educación",
        "Descubre los secretos del universo y los experimentos más asombrosos.",
        ["FÍSICA: Comprende los principios que explican el movimiento y las fuerzas del universo.", "QUÍMICA: Explora las reacciones y propiedades de la materia en diferentes condiciones.", "ASTRONOMÍA: Descubre los misterios del espacio, los planetas y las galaxias."],
        ["img/conferencia de ciencias.jpg"]
    )
];

const eventosLista = document.getElementById("eventos-lista");
const eventosInscritos = document.getElementById("eventos-inscritos");
const modal = document.getElementById("modal");
const modalTitulo = document.getElementById("modal-titulo");
const modalDescripcion = document.getElementById("modal-descripcion");
const modalActividades = document.getElementById("modal-actividades");
const modalImagen1 = document.getElementById("modal-imagen1");
const closeModal = document.querySelector(".close");


function actualizarInscritos() {
    eventosInscritos.innerHTML = "";
    eventos.filter(e => e.inscrito).forEach(evento => {
        const div = document.createElement("div");
        div.className = "evento";
        div.innerHTML = `
      <h3>${evento.nombre}</h3>
      <p><strong>Fecha:</strong> ${evento.fecha}</p>
      <p><strong>Ubicación:</strong> ${evento.ubicacion}</p>
      <p><strong>Categoría:</strong> ${evento.categoria}</p>
    `;
        eventosInscritos.appendChild(div);
    });
}


eventos.forEach((evento, index) => {
    const div = document.createElement("div");
    div.className = "evento";
    div.innerHTML = `
    <h3>${evento.nombre}</h3>
    <p><strong>Fecha:</strong> ${evento.fecha}</p>
    <p><strong>Ubicación:</strong> ${evento.ubicacion}</p>
    <p><strong>Categoría:</strong> ${evento.categoria}</p>
    <button class="boton ver">Ver</button>
    <button class="boton registrar">${evento.inscrito ? "Cancelar inscripción" : "Registrarse"}</button>
  `;
    eventosLista.appendChild(div);

    div.querySelector(".ver").addEventListener("click", () => {
        modal.style.display = "block";
        modalTitulo.textContent = evento.nombre;
        modalDescripcion.textContent = evento.descripcion;


        modalActividades.innerHTML = "";
        evento.actividades.forEach(act => {
            const li = document.createElement("li");


            const [titulo, texto] = act.split(":");

            li.innerHTML = `
    <span class="actividad-titulo">${titulo}:</span>
    ${texto.trim()}
  `;

            modalActividades.appendChild(li);
        });



        modalImagen1.src = evento.imagenes[0];
    });


    const botonRegistrar = div.querySelector(".registrar");
    botonRegistrar.addEventListener("click", () => {
        if (!evento.inscrito) {
            evento.registrar();
            botonRegistrar.textContent = "Cancelar inscripción";
        } else {
            evento.cancelar();
            botonRegistrar.textContent = "Registrarse";
        }
        actualizarInscritos();
    });
});


closeModal.addEventListener("click", () => { modal.style.display = "none"; });
window.addEventListener("click", (e) => { if (e.target === modal) modal.style.display = "none"; });

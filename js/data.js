
/* =========================================
   BECALIA - CATÁLOGO DE BECAS

   Los datos de convocatorias, fechas y
   estados son demostrativos.
========================================= */

/* =========================================
   1. BECAS PRINCIPALES
========================================= */

const BECALIA_BECAS = [

    {
        id: "mext",
        nombre: "Beca MEXT",
        institucion: "Gobierno de Japón",
        pais: "Japón",
        nivel: "Pregrado / Posgrado",
        imagen: "beca-mext.jpg",
        estado: "Ejemplo",
        descripcion:
            "Oportunidad educativa del Gobierno de Japón."
    },

    {
        id: "erasmus",
        nombre: "Erasmus+",
        institucion: "Unión Europea",
        pais: "Europa",
        nivel: "Pregrado / Posgrado",
        imagen: "beca-erasmus.png",
        estado: "Ejemplo",
        descripcion:
            "Programa europeo de educación y movilidad."
    },

    {
        id: "alianza",
        nombre: "Beca Alianza del Pacífico",
        institucion: "Alianza del Pacífico",
        pais: "América Latina",
        nivel: "Pregrado / Posgrado",
        imagen: "beca-alianza.png",
        estado: "Ejemplo",
        descripcion:
            "Oportunidad de movilidad académica internacional."
    }

];


/* =========================================
   2. BECAS ADICIONALES DE EXPLORAR
========================================= */

const BECALIA_EXPLORAR_EXTRA = [

    /* BECA CANADÁ GLOBAL */

    {
        id: "canada",
        nombre: "Beca Canadá Global",
        institucion: "Programa de ejemplo",
        pais: "Canadá",
        nivel: "Pregrado / Posgrado",
        imagen: "beca-canada.png",
        estado: "cerrada",

        apoyos: [
            "Matrícula",
            "Alojamiento"
        ],

        descripcion:
            "Oportunidad académica de demostración."
    },


    /* BECA FUNDACIÓN CAROLINA */

    {
        id: "carolina",
        nombre: "Beca Fundación Carolina",
        institucion: "Fundación Carolina",
        pais: "España",
        nivel: "Posgrado",
        imagen: "Beca-Fundacion.png",
        estado: "sin-confirmar",

        apoyos: [
            "Matrícula",
            "Manutención"
        ],

        descripcion:
            "Programa de estudios de posgrado."
    },


    /* BECA TALENTO PERÚ */

    {
        id: "talento-peru",
        nombre: "Beca Talento Perú",
        institucion: "Programa de ejemplo",
        pais: "Perú",
        nivel: "Pregrado",
        imagen: "Beca-talento.png",
        estado: "abierta",

        apoyos: [
            "Matrícula",
            "Manutención"
        ],

        descripcion:
            "Oportunidad de demostración en Perú."
    },


    /* BECA HORIZONTE ESCOLAR */

    {
        id: "horizonte-escolar",
        nombre: "Beca Horizonte Escolar",
        institucion: "Programa educativo de ejemplo",
        pais: "Perú",
        nivel: "Secundaria",
        imagen: "Beca-Horizonte.png",
        estado: "proxima",

        apoyos: [
            "Matrícula",
            "Seguro médico"
        ],

        descripcion:
            "Programa demostrativo de apoyo para estudiantes de secundaria."
    },


    /* BECA INNOVACIÓN EN SALUD */

    {
        id: "innovacion-salud",
        nombre: "Beca Innovación en Salud",
        institucion: "Instituto académico de ejemplo",
        pais: "Canadá",
        nivel: "Posgrado",
        imagen: "Beca-Salud.png",
        estado: "abierta",

        apoyos: [
            "Matrícula",
            "Alojamiento",
            "Seguro médico"
        ],

        descripcion:
            "Programa demostrativo para estudios relacionados con ciencias de la salud."
    },


    /* BECA CREATIVIDAD GLOBAL */

    {
        id: "creatividad-global",
        nombre: "Beca Creatividad Global",
        institucion: "Red educativa de ejemplo",
        pais: "España",
        nivel: "Pregrado",
        imagen: "Beca-creatividad.png",
        estado: "sin-confirmar",

        apoyos: [
            "Manutención",
            "Pasajes"
        ],

        descripcion:
            "Programa demostrativo para estudiantes de arte y diseño."
    }

];


/* =========================================
   3. DATOS PARA LOS FILTROS DE EXPLORAR

   Fechas y estados simulados para
   probar las funciones de Becalia.
========================================= */

const BECALIA_DATOS_FILTROS = {

    /* MEXT */

    mext: {

        niveles: [
            "Pregrado",
            "Posgrado"
        ],

        areas: ["Todas"],

        destinos: ["Japón"],

        modalidades: ["Presencial"],

        apoyos: [
            "Matrícula",
            "Alojamiento",
            "Pasajes"
        ],

        estado: "abierta",
        fechaCierre: "2027-01-15"
    },


    /* ERASMUS+ */

    erasmus: {

        niveles: [
            "Pregrado",
            "Posgrado"
        ],

        areas: ["Todas"],

        destinos: [
            "España",
            "Europa"
        ],

        modalidades: ["Presencial"],

        apoyos: [
            "Matrícula",
            "Manutención",
            "Pasajes"
        ],

        estado: "proxima",
        fechaCierre: "2027-02-20"
    },


    /* ALIANZA DEL PACÍFICO */

    alianza: {

        niveles: [
            "Pregrado",
            "Posgrado"
        ],

        areas: ["Todas"],

        destinos: [
            "América Latina"
        ],

        modalidades: ["Presencial"],

        apoyos: [
            "Matrícula",
            "Pasajes"
        ],

        estado: "abierta",
        fechaCierre: "2026-12-10"
    },


    /* CANADÁ GLOBAL */

    canada: {

        niveles: [
            "Pregrado",
            "Posgrado"
        ],

        areas: [
            "Ingeniería y tecnología",
            "Ciencias naturales"
        ],

        destinos: ["Canadá"],

        modalidades: ["Presencial"],

        apoyos: [
            "Matrícula",
            "Alojamiento"
        ],

        estado: "cerrada",
        fechaCierre: "2026-11-15"
    },


    /* FUNDACIÓN CAROLINA */

    carolina: {

        niveles: ["Posgrado"],

        areas: [
            "Ciencias sociales",
            "Humanidades"
        ],

        destinos: ["España"],

        modalidades: [
            "Presencial",
            "Semipresencial"
        ],

        apoyos: [
            "Matrícula",
            "Manutención"
        ],

        estado: "sin-confirmar",
        fechaCierre: null
    },


    /* TALENTO PERÚ */

    "talento-peru": {

        niveles: ["Pregrado"],

        areas: [
            "Ingeniería y tecnología",
            "Ciencias de la salud"
        ],

        destinos: ["Perú"],

        modalidades: [
            "Presencial",
            "Virtual"
        ],

        apoyos: [
            "Matrícula",
            "Manutención"
        ],

        estado: "abierta",
        fechaCierre: "2026-12-05"
    },


    /* HORIZONTE ESCOLAR */

    "horizonte-escolar": {

        niveles: ["Secundaria"],

        areas: ["Todas"],

        destinos: ["Perú"],

        modalidades: ["Virtual"],

        apoyos: [
            "Matrícula",
            "Seguro médico"
        ],

        estado: "proxima",
        fechaCierre: "2027-03-15"
    },


    /* INNOVACIÓN EN SALUD */

    "innovacion-salud": {

        niveles: ["Posgrado"],

        areas: [
            "Ciencias de la salud",
            "Ciencias naturales"
        ],

        destinos: ["Canadá"],

        modalidades: ["Semipresencial"],

        apoyos: [
            "Matrícula",
            "Alojamiento",
            "Seguro médico"
        ],

        estado: "abierta",
        fechaCierre: "2027-01-30"
    },


    /* CREATIVIDAD GLOBAL */

    "creatividad-global": {

        niveles: ["Pregrado"],

        areas: [
            "Arte y diseño",
            "Humanidades"
        ],

        destinos: [
            "España",
            "Europa"
        ],

        modalidades: ["Virtual"],

        apoyos: [
            "Manutención",
            "Pasajes"
        ],

        estado: "sin-confirmar",
        fechaCierre: null
    }

};


/* Información compartida de las convocatorias de demostración. */
const BECALIA_INFORMACION = {

        mext: {
            descripcion:
                "Estudia en Japón con una beca del Gobierno " +
                "japonés dirigida a estudiantes internacionales.",

            destacado:
                "Ofrece la posibilidad de vivir una experiencia " +
                "académica en Japón, conocer su cultura y " +
                "desarrollar nuevas competencias.",

            duracion: "1 a 5 años",

            apertura: "2026-12-01",
            cierre: "2027-01-15",
            resultados: "2027-04-30",

            requisitos: [
                "Acreditar estudios previos para el nivel elegido.",
                "Presentar un historial académico satisfactorio.",
                "Cumplir las condiciones de admisión académica."
            ],

            adicionales: [
                "Cumplir los criterios de nacionalidad y edad.",
                "Participar en las evaluaciones de selección.",
                "Acreditar conocimientos de japonés o inglés, según la modalidad."
            ],

            beneficios: [
                "Matrícula",
                "Alojamiento",
                "Pasajes"
            ],

            documentos: [
                "Formulario de solicitud",
                "Certificados de estudios",
                "Historial de calificaciones",
                "Carta de recomendación",
                "Certificado médico",
                "Documentación de idioma"
            ]
        },

        erasmus: {
            descripcion:
                "Amplía tu formación mediante programas " +
                "de intercambio y estudios internacionales en Europa.",

            destacado:
                "Permite estudiar en instituciones europeas, " +
                "compartir experiencias internacionales " +
                "y desarrollar una visión global.",

            duracion: "6 a 24 meses",

            apertura: "2026-11-20",
            cierre: "2027-02-20",
            resultados: "2027-05-14",

            requisitos: [
                "Cumplir el perfil académico del programa elegido.",
                "Presentar certificados académicos.",
                "Acreditar el idioma de enseñanza solicitado."
            ],

            adicionales: [
                "Postular mediante la institución o consorcio correspondiente.",
                "Presentar una carta de motivación.",
                "Cumplir las condiciones de movilidad internacional."
            ],

            beneficios: [
                "Matrícula",
                "Manutención",
                "Pasajes"
            ],

            documentos: [
                "Pasaporte",
                "Historial académico",
                "Currículum vitae",
                "Carta de motivación",
                "Certificado de idioma",
                "Cartas de recomendación"
            ]
        },

        alianza: {
            descripcion:
                "Realiza una experiencia de intercambio académico " +
                "en países de la Alianza del Pacífico.",

            destacado:
                "Promueve la movilidad estudiantil y el " +
                "intercambio de conocimientos entre instituciones " +
                "latinoamericanas.",

            duracion: "1 semestre",

            apertura: "2027-01-11",
            cierre: "2027-03-12",
            resultados: "2027-05-07",

            requisitos: [
                "Estudiar en una institución académica elegible.",
                "Mantener un rendimiento académico satisfactorio.",
                "Contar con un plan de estudios para el intercambio."
            ],

            adicionales: [
                "Obtener aceptación de la institución receptora.",
                "Cumplir las condiciones de movilidad.",
                "Presentar los documentos de viaje correspondientes."
            ],

            beneficios: [
                "Matrícula",
                "Pasajes"
            ],

            documentos: [
                "Documento de identidad",
                "Constancia de matrícula",
                "Historial de notas",
                "Carta de aceptación",
                "Plan de actividades académicas"
            ]
        },

        canada: {
            descripcion:
                "Desarrolla tus estudios en Canadá y fortalece " +
                "tu formación académica en un entorno internacional.",

            destacado:
                "Una oportunidad para desarrollar competencias " +
                "profesionales y conocer nuevas metodologías educativas.",

            duracion: "1 a 2 años",

            apertura: "2027-01-15",
            cierre: "2027-03-25",
            resultados: "2027-05-22",

            requisitos: [
                "Contar con estudios previos compatibles con el programa.",
                "Presentar un buen historial académico.",
                "Cumplir el perfil de admisión de la institución."
            ],

            adicionales: [
                "Acreditar el idioma solicitado.",
                "Contar con pasaporte vigente.",
                "Presentar una carta de motivación."
            ],

            beneficios: [
                "Matrícula",
                "Alojamiento"
            ],

            documentos: [
                "Pasaporte",
                "Certificados académicos",
                "Historial de notas",
                "Carta de motivación",
                "Certificado de idioma"
            ]
        },

        carolina: {
            descripcion:
                "Accede a oportunidades de posgrado " +
                "y especialización en instituciones españolas.",

            destacado:
                "Favorece el desarrollo académico y profesional " +
                "mediante formación especializada en España.",

            duracion: "1 a 2 años",

            apertura: "2027-01-12",
            cierre: "2027-03-10",
            resultados: "2027-05-28",

            requisitos: [
                "Contar con título universitario.",
                "Cumplir el perfil del programa de posgrado.",
                "Acreditar formación académica relacionada."
            ],

            adicionales: [
                "Cumplir los criterios de nacionalidad y residencia.",
                "Completar la solicitud correspondiente.",
                "Presentar la documentación requerida por el posgrado."
            ],

            beneficios: [
                "Matrícula",
                "Manutención"
            ],

            documentos: [
                "Documento de identidad",
                "Título universitario",
                "Historial académico",
                "Currículum vitae",
                "Documentos del programa seleccionado"
            ]
        },

        "talento-peru": {
            descripcion:
                "Continúa tus estudios de pregrado " +
                "con apoyo para tu formación profesional en Perú.",

            destacado:
                "Busca facilitar la continuidad universitaria " +
                "y apoyar el desarrollo académico del estudiante.",

            duracion: "1 año académico",

            apertura: "2027-01-05",
            cierre: "2027-02-12",
            resultados: "2027-03-26",

            requisitos: [
                "Estar matriculado o admitido en pregrado.",
                "Presentar historial académico satisfactorio.",
                "Acreditar continuidad de estudios."
            ],

            adicionales: [
                "Residir en Perú.",
                "Presentar una carta de motivación.",
                "Completar la solicitud."
            ],

            beneficios: [
                "Matrícula",
                "Manutención"
            ],

            documentos: [
                "DNI",
                "Constancia de matrícula",
                "Historial de notas",
                "Carta de motivación",
                "Formulario de postulación"
            ]
        },

        "horizonte-escolar": {
            descripcion:
                "Apoyo educativo para estudiantes " +
                "de secundaria que desean continuar sus estudios.",

            destacado:
                "Impulsa el desarrollo escolar y fortalece " +
                "la preparación para futuros estudios.",

            duracion: "1 año escolar",

            apertura: "2027-02-01",
            cierre: "2027-03-15",
            resultados: "2027-04-20",

            requisitos: [
                "Cursar estudios de secundaria.",
                "Contar con matrícula vigente.",
                "Presentar el rendimiento escolar."
            ],

            adicionales: [
                "Contar con autorización del apoderado.",
                "Presentar identificación del estudiante.",
                "Completar el formulario de postulación."
            ],

            beneficios: [
                "Matrícula",
                "Seguro médico"
            ],

            documentos: [
                "Documento de identidad",
                "Constancia de matrícula",
                "Boleta de notas",
                "Autorización del apoderado"
            ]
        },

        "innovacion-salud": {
            descripcion:
                "Especialízate en investigación y tecnología " +
                "aplicadas a las ciencias de la salud.",

            destacado:
                "Promueve proyectos de investigación " +
                "y soluciones innovadoras para el sector salud.",

            duracion: "2 años",

            apertura: "2027-02-15",
            cierre: "2027-04-20",
            resultados: "2027-06-12",

            requisitos: [
                "Contar con formación universitaria en áreas afines.",
                "Presentar antecedentes académicos.",
                "Elaborar una propuesta de investigación."
            ],

            adicionales: [
                "Acreditar el idioma requerido.",
                "Participar en actividades semipresenciales.",
                "Presentar referencias académicas."
            ],

            beneficios: [
                "Matrícula",
                "Alojamiento",
                "Seguro médico"
            ],

            documentos: [
                "Título universitario",
                "Historial académico",
                "Currículum vitae",
                "Propuesta de investigación",
                "Cartas de recomendación"
            ]
        },

        "creatividad-global": {
            descripcion:
                "Desarrolla proyectos creativos " +
                "en arte y diseño mediante formación virtual.",

            destacado:
                "Promueve la creatividad, la experimentación " +
                "y el desarrollo de un portafolio profesional.",

            duracion: "6 meses",

            apertura: "2027-02-08",
            cierre: "2027-04-08",
            resultados: "2027-05-30",

            requisitos: [
                "Tener formación o interés en arte y diseño.",
                "Presentar un portafolio de trabajos.",
                "Disponer de tiempo para la formación virtual."
            ],

            adicionales: [
                "Presentar una propuesta creativa.",
                "Contar con acceso a internet.",
                "Completar el formulario de postulación."
            ],

            beneficios: [
                "Manutención",
                "Pasajes"
            ],

            documentos: [
                "Documento de identidad",
                "Portafolio creativo",
                "Carta de motivación",
                "Historial académico",
                "Propuesta de proyecto"
            ]
        }
    };

// Una única fecha de cierre para catálogo, calendario, avisos y detalle.
Object.entries(BECALIA_INFORMACION).forEach(([id, info]) => {
    if (BECALIA_DATOS_FILTROS[id]) BECALIA_DATOS_FILTROS[id].fechaCierre = info.cierre;
});

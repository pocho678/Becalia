
/*
* BECALIA - CATÁLOGO DE DEMOSTRACIÓN
* Los datos todavía no representan
* convocatorias verificadas y vigentes.
*/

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
BECALIA - BECAS EXTRA PARA EXPLORAR
Datos de demostración
========================================= */

const BECALIA_EXPLORAR_EXTRA = [
{
    id: "canada",
    nombre: "Beca Canadá Global",
    institucion: "Programa de ejemplo",
    pais: "Canadá",
    nivel: "Pregrado / Posgrado",
    imagen: "beca-canada.png",
    estado: "cerrada",
    apoyos: ["Matrícula", "Alojamiento"],
    descripcion: "Oportunidad académica de demostración."
},
{
    id: "carolina",
    nombre: "Beca Fundación Carolina",
    institucion: "Fundación Carolina",
    pais: "España",
    nivel: "Posgrado",
    imagen: "beca-carolina.png",
    estado: "sin-confirmar",
    apoyos: ["Matrícula", "Manutención"],
    descripcion: "Programa de estudios de posgrado."
},
{
    id: "talento-peru",
    nombre: "Beca Talento Perú",
    institucion: "Programa de ejemplo",
    pais: "Perú",
    nivel: "Pregrado",
    imagen: "beca-peru.png",
    estado: "abierta",
    apoyos: ["Matrícula", "Manutención"],
    descripcion: "Oportunidad de demostración en Perú."
},

/* BECA HORIZONTE ESCOLAR */
{
    id: "horizonte-escolar",
    nombre: "Beca Horizonte Escolar",
    institucion: "Programa educativo de ejemplo",
    pais: "Perú",
    nivel: "Secundaria",
    imagen: "beca-peru.png",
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
    imagen: "beca-canada.png",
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
    imagen: "beca-carolina.png",
    estado: "sin-confirmar",
    apoyos: [
        "Manutención",
        "Pasajes"
    ],
    descripcion:
        "Programa demostrativo para estudiantes de arte y diseño."
},

];
/*NUEVOCORREGIDO*/

/* =========================================
DATOS PARA LOS FILTROS DE EXPLORAR
========================================= */

/*
* IMPORTANTE:
* Estos datos son simulados para probar
* las funciones del prototipo.
*
* No representan plazos ni estados
* oficiales de convocatorias reales.
*/

const BECALIA_DATOS_FILTROS = {

mext: {
    niveles: ["Pregrado", "Posgrado"],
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

erasmus: {
    niveles: ["Pregrado", "Posgrado"],
    areas: ["Todas"],
    destinos: ["España", "Europa"],
    modalidades: ["Presencial"],
    apoyos: [
        "Matrícula",
        "Manutención",
        "Pasajes"
    ],
    estado: "proxima",
    fechaCierre: "2027-02-20"
},

alianza: {
    niveles: ["Pregrado", "Posgrado"],
    areas: ["Todas"],
    destinos: ["América Latina"],
    modalidades: ["Presencial"],
    apoyos: ["Matrícula", "Pasajes"],
    estado: "abierta",
    fechaCierre: "2026-12-10"
},

canada: {
    niveles: ["Pregrado", "Posgrado"],
    areas: [
        "Ingeniería y tecnología",
        "Ciencias naturales"
    ],
    destinos: ["Canadá"],
    modalidades: ["Presencial"],
    apoyos: ["Matrícula", "Alojamiento"],
    estado: "cerrada",
    fechaCierre: "2026-11-15"
},

carolina: {
    niveles: ["Posgrado"],
    areas: [
        "Ciencias sociales",
        "Humanidades"
    ],
    destinos: ["España"],
    modalidades: ["Presencial", "Semipresencial"],
    apoyos: ["Matrícula", "Manutención"],
    estado: "sin-confirmar",
    fechaCierre: null
},

"talento-peru": {
    niveles: ["Pregrado"],
    areas: [
        "Ingeniería y tecnología",
        "Ciencias de la salud"
    ],
    destinos: ["Perú"],
    modalidades: ["Presencial", "Virtual"],
    apoyos: ["Matrícula", "Manutención"],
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
    destinos: ["España", "Europa"],
    modalidades: ["Virtual"],
    apoyos: [
        "Manutención",
        "Pasajes"
    ],
    estado: "sin-confirmar",
    fechaCierre: null
}


};

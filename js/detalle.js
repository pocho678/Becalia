
/* =========================================
   BECALIA - DETALLE DE OPORTUNIDAD
   Información y comportamiento
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const catalogo = [
        ...BECALIA_BECAS,
        ...BECALIA_EXPLORAR_EXTRA
    ];

    const id = new URLSearchParams(
        location.search
    ).get("beca");

    const beca = catalogo.find(
        elemento => elemento.id === id
    );

    const $ = idElemento =>
        document.getElementById(idElemento);

    if (!beca) {
        $("detalleNoEncontrada").hidden = false;
        return;
    }

    /* =====================================
       INFORMACIÓN DE LAS OPORTUNIDADES

       Fechas usadas para el proyecto.
    ===================================== */

    const informacion = {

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

    const info = informacion[beca.id];

    if (!info) {
        $("detalleNoEncontrada").hidden = false;
        return;
    }

    const filtros = BECALIA_DATOS_FILTROS[beca.id] || {};

    const niveles = filtros.niveles || [beca.nivel];
    const destinos = filtros.destinos || [beca.pais];
    const modalidades = filtros.modalidades || ["Presencial"];

    /* =====================================
       FUNCIONES AUXILIARES
    ===================================== */

    function escribir(idElemento, texto) {
        const elemento = $(idElemento);
        if (elemento) elemento.textContent = texto;
    }

    function fechaLegible(fecha) {
        const [a, m, d] = fecha.split("-").map(Number);

        return new Intl.DateTimeFormat("es-PE", {
            day: "numeric",
            month: "long",
            year: "numeric"
        }).format(new Date(a, m - 1, d));
    }

    function rellenarLista(idElemento, elementos) {
        const contenedor = $(idElemento);

        contenedor.replaceChildren();

        elementos.forEach(texto => {
            const li = document.createElement("li");
            li.textContent = texto;
            contenedor.appendChild(li);
        });
    }

    /* =====================================
       PORTADA Y RESUMEN
    ===================================== */

    document.title = beca.nombre + " | Becalia";

    escribir("detalleNombre", beca.nombre);
    escribir(
        "detalleInstitucion",
        beca.institucion + " · " + beca.pais
    );

    escribir("detalleEstado", "Convocatoria 2027");
    escribir("detalleFechaHero", fechaLegible(info.cierre));

    escribir("detalleDescripcion", info.descripcion);
    escribir("detalleDestacado", info.destacado);

    escribir("detalleNivel", niveles.join(" / "));
    escribir("detallePais", destinos.join(", "));
    escribir("detalleModalidad", modalidades.join(" / "));
    escribir("detalleDuracion", info.duracion);

    /* =====================================
       REQUISITOS
    ===================================== */

    rellenarLista(
        "detalleRequisitosAcademicos",
        info.requisitos
    );

    rellenarLista(
        "detalleRequisitosAdicionales",
        info.adicionales
    );

    /* =====================================
       BENEFICIOS Y GASTOS
    ===================================== */

    const apoyos = {
        "Matrícula": [
            "🎓",
            "Matrícula",
            "Apoyo económico para los costos académicos."
        ],
        "Alojamiento": [
            "⌂",
            "Alojamiento",
            "Apoyo para vivienda durante el periodo de estudios."
        ],
        "Manutención": [
            "♡",
            "Manutención",
            "Ayuda para alimentación y necesidades cotidianas."
        ],
        "Pasajes": [
            "✈",
            "Pasajes",
            "Apoyo para desplazamientos relacionados con los estudios."
        ],
        "Seguro médico": [
            "✚",
            "Seguro médico",
            "Apoyo para gastos de atención médica."
        ]
    };

    const gastos = [
        [
            "▣",
            "Trámites",
            "Documentos, certificados y traducciones."
        ],
        [
            "⌂",
            "Gastos personales",
            "Alimentación, vivienda o materiales adicionales."
        ],
        [
            "✈",
            "Transporte",
            "Desplazamientos no incluidos en el apoyo."
        ],
        [
            "◷",
            "Imprevistos",
            "Dinero reservado para necesidades inesperadas."
        ]
    ];

    function agregarTarjeta(
        idContenedor,
        icono,
        titulo,
        descripcion,
        clase
    ) {
        const tarjeta = document.createElement("article");
        tarjeta.className = clase;

        const simbolo = document.createElement("span");
        simbolo.className = "detalle-beneficio-icono";
        simbolo.textContent = icono;
        simbolo.setAttribute("aria-hidden", "true");

        const h3 = document.createElement("h3");
        h3.textContent = titulo;

        const p = document.createElement("p");
        p.textContent = descripcion;

        tarjeta.append(simbolo, h3, p);

        $(idContenedor).appendChild(tarjeta);
    }

    info.beneficios.forEach(tipo => {
        const datos = apoyos[tipo];

        if (!datos) return;

        agregarTarjeta(
            "detalleBeneficiosGrid",
            datos[0],
            datos[1],
            datos[2],
            "detalle-beneficio"
        );
    });

    gastos.forEach(gasto => {
        agregarTarjeta(
            "detalleGastosGrid",
            gasto[0],
            gasto[1],
            gasto[2],
            "detalle-gasto"
        );
    });

    /* =====================================
       FECHAS
    ===================================== */

    escribir(
        "fechaTabApertura",
        fechaLegible(info.apertura)
    );

    escribir(
        "fechaTabCierre",
        fechaLegible(info.cierre)
    );

    escribir(
        "fechaTabResultados",
        fechaLegible(info.resultados)
    );

    /* =====================================
       GUARDADAS
    ===================================== */

    const botonGuardar = $("detalleGuardar");

    botonGuardar.dataset.beca = beca.id;
    botonGuardar.dataset.nombre = beca.nombre;

    if (typeof BecaliaGuardadas !== "undefined") {
        BecaliaGuardadas.actualizarInterfaz();
    }

    /* =====================================
       DOCUMENTOS INTERACTIVOS
    ===================================== */

    const contenedorDocumentos = $(
        "detalleDocumentosLista"
    );

    const clave = "becalia_documentos_" + beca.id;

    let marcados = [];

    try {
        const almacenados = JSON.parse(
            localStorage.getItem(clave) || "[]"
        );

        if (Array.isArray(almacenados)) {
            marcados = almacenados;
        }

    } catch (error) {
        marcados = [];
    }

    function actualizarProgreso() {
        const inputs = [
            ...contenedorDocumentos.querySelectorAll(
                "input[type='checkbox']"
            )
        ];

        const completados = inputs.filter(
            input => input.checked
        ).length;

        const total = inputs.length;

        const porcentaje = total
            ? Math.round(completados / total * 100)
            : 0;

        escribir(
            "documentosContador",
            completados + " de " + total + " documentos"
        );

        escribir(
            "documentosPorcentaje",
            porcentaje + "%"
        );

        $("documentosBarra").style.width =
            porcentaje + "%";

        $("documentosProgreso").setAttribute(
            "aria-valuenow",
            String(porcentaje)
        );

        /* GATITO DINÁMICO */

        const cajaGatito = $("detalleGatito");
        const imagenGatito = $("detalleGatitoImagen");

        if (total > 0 && completados === total) {

            cajaGatito.classList.add("completado");

            escribir(
                "detalleGatitoTitulo",
                "¡Lo lograste!"
            );

            escribir(
                "detalleGatitoMensaje",
                "¡Preparaste todos tus documentos! " +
                "Ahora puedes revisar las fechas y continuar."
            );

            escribir(
                "detalleGatitoEstado",
                "Documentos completos ✓"
            );

            if (!imagenGatito.querySelector("img")) {
                imagenGatito.textContent = "✦";
            }

        } else {

            cajaGatito.classList.remove("completado");

            escribir(
                "detalleGatitoTitulo",
                "¡Tú puedes!"
            );

            escribir(
                "detalleGatitoMensaje",
                "Cada documento listo es un paso más " +
                "hacia tu meta."
            );

            escribir(
                "detalleGatitoEstado",
                "En preparación"
            );

            if (!imagenGatito.querySelector("img")) {
                imagenGatito.textContent = "♡";
            }
        }
    }

    info.documentos.forEach((nombre, indice) => {

        const label = document.createElement("label");
        label.className = "detalle-documento";

        const input = document.createElement("input");
        input.type = "checkbox";
        input.checked = marcados.includes(indice);

        const span = document.createElement("span");
        span.textContent = nombre;

        input.addEventListener("change", () => {

            const seleccionados = [
                ...contenedorDocumentos.querySelectorAll(
                    "input[type='checkbox']"
                )
            ].flatMap((control, i) =>
                control.checked ? [i] : []
            );

            try {
                localStorage.setItem(
                    clave,
                    JSON.stringify(seleccionados)
                );
            } catch (error) {
                // Se mantiene la interacción actual.
            }

            actualizarProgreso();
        });

        label.append(input, span);
        contenedorDocumentos.appendChild(label);
    });

    actualizarProgreso();

    /* =====================================
       PESTAÑAS
    ===================================== */

    const botones = [
        ...document.querySelectorAll(".detalle-tab")
    ];

    function cambiarSeccion(nombre) {
        botones.forEach(boton => {

            const activo =
                boton.dataset.panel === nombre;

            boton.classList.toggle("active", activo);

            if (activo) {
                boton.setAttribute(
                    "aria-current",
                    "true"
                );
            } else {
                boton.removeAttribute("aria-current");
            }

            const panel = $(
                "panel-" + boton.dataset.panel
            );

            if (panel) panel.hidden = !activo;
        });
    }

    botones.forEach(boton => {
        boton.addEventListener("click", () => {
            cambiarSeccion(boton.dataset.panel);
        });
    });

    document.querySelectorAll("[data-ir]").forEach(
        boton => {

            boton.addEventListener("click", () => {
                cambiarSeccion(boton.dataset.ir);

                document.querySelector(
                    ".detalle-tabs"
                ).scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            });
        }
    );

    $("detalleContenido").hidden = false;
});

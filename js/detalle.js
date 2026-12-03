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
       BANNER DINÁMICO DE LA BECA
    ===================================== */

    const imagenesBecas = {
        mext: "beca-mext.jpg",
        erasmus: "beca-erasmus.png",
        alianza: "beca-alianza.png",
        canada: "beca-canada.png",
        carolina: "Beca-Fundacion.png",
        "talento-peru": "Beca-talento.png",
        "horizonte-escolar": "Beca-Horizonte.png",
        "innovacion-salud": "Beca-Salud.png",
        "creatividad-global": "Beca-creatividad.png"
    };

    const bannerBeca = $("bannerBeca");

    const imagenBanner =
        beca.imagen || imagenesBecas[beca.id];

    if (bannerBeca && imagenBanner) {

        const fotoPortada = document.createElement("img");
        fotoPortada.className = "detalle-foto-portada";
        fotoPortada.src = "../assets/images/" + imagenBanner;
        fotoPortada.alt = "";
        fotoPortada.decoding = "async";
        bannerBeca.appendChild(fotoPortada);
        bannerBeca.classList.add("con-foto");
        bannerBeca.dataset.beca = beca.id;
    }

    /* =====================================
       INFORMACIÓN DE LAS OPORTUNIDADES
       Fechas usadas para el proyecto.
    ===================================== */

    const info = BECALIA_INFORMACION[beca.id];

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
        if (!fecha) return "Consultar cronograma oficial";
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

    escribir("detalleEstado", estadoConvocatoriaDemo(info));
    escribir("detalleFechaHero", fechaLegible(info.cierre));

    escribir("detalleDescripcion", info.descripcion);
    escribir("detalleDestacado", info.destacado);

    escribir("detalleNivel", niveles.join(" / "));
    escribir("detallePais", destinos.join(", "));
    escribir("detalleModalidad", modalidades.join(" / "));
    escribir("detalleDuracion", info.duracion);

    /* HU-19, HU-21 a HU-24: orientación, fuentes y plazos. */
    const fuente = BECALIA_FUENTES[beca.id];
    escribir("detalleProcedencia", "Fuente de la ficha: resumen académico de Becalia." +
        (fuente ? " Referencia institucional: " + fuente.institucion + "." : " No corresponde a una convocatoria oficial registrada."));
    escribir("detalleRevision", fuente?.revision ? "Revisión registrada: " + fuente.revision + ". Consulta las bases vigentes antes de postular." : "Fecha de revisión no especificada; consulta la fuente oficial.");
    escribir("detalleActualizacionInstitucional", "Las instituciones pueden modificar las bases; revisa el cronograma en la fuente enlazada.");
    escribir("detalleAlcance", fuente ? fuente.alcance + " Guardar una beca aquí no equivale a postular." : "No se han registrado bases, postulación ni canales de consulta oficiales para esta oportunidad de ejemplo.");

    function enlaceExterno(texto, url) {
        const a = document.createElement("a");
        a.href = url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = texto + " (sitio externo ↗)";
        return a;
    }

    if (fuente) {
        const enlaces = $("detalleEnlacesOficiales");
        [["Consultar bases y condiciones", fuente.bases], ["Cómo postular", fuente.postulacion], ["Canales de consulta", fuente.consulta]].forEach(([texto, url]) => {
            if (url && !Array.from(enlaces.querySelectorAll("a")).some(a => a.getAttribute("href") === url)) enlaces.appendChild(enlaceExterno((fuente.bases === fuente.postulacion && url === fuente.bases ? "Bases y cómo postular" + (fuente.consulta === url ? " · consultas" : "") : texto) + " · " + fuente.institucion, url));
        });
    }

    const guias = $("detalleGuiasDocumentos");
    const organizadas = organizarGuiasDocumentales(beca.id, info.documentos);
    organizadas.registros.forEach(guia => {
        const li = document.createElement("li");
        const titulo = document.createElement("strong");
        titulo.textContent = guia.nombre;
        const nota = document.createElement("span");
        nota.textContent = guia.texto;
        li.append(titulo, nota);
        if (!guia.compartida) li.appendChild(enlaceExterno(guia.etiqueta, guia.url));
        guias.appendChild(li);
    });
    const referencias = document.createElement("li");
    const encabezado = document.createElement("strong");
    encabezado.textContent = "Referencias comunes y bases oficiales";
    referencias.append(encabezado);
    organizadas.compartidas.forEach(ref => {
        referencias.appendChild(enlaceExterno(ref.etiqueta, ref.url));
        if (ref.documentos.length) {
            const nota = document.createElement("span");
            nota.textContent = "Consultar para: " + ref.documentos.join(" · ") + ".";
            referencias.append(nota);
        }
    });
    guias.appendChild(referencias);
    escribir("fechaAdmision", "Consulta el plazo de admisión con la institución receptora; puede ser distinto al plazo de la beca.");
    escribir("fechaSolicitudBeca", info.cierre ? fechaLegible(info.cierre) : "Consultar la convocatoria oficial");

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

    /* HU-15: explicaciones contextuales, solo para términos del requisito. */
    const glosariosPorBeca = {
    "mext": {
        "Acreditar estudios previos": "Demostrar los estudios realizados mediante los documentos académicos que solicita la modalidad.",
        "historial académico": "Registro de cursos y calificaciones obtenidas durante tus estudios.",
        "admisión académica": "Proceso mediante el cual la institución educativa determina si puedes ingresar al programa.",
        "evaluaciones de selección": "Pruebas o entrevistas utilizadas para evaluar a los postulantes.",
        "modalidad": "Categoría de la beca MEXT a la que postulas; sus condiciones pueden variar."
    },
    "erasmus": {
        "perfil académico": "Formación y conocimientos que exige el programa elegido.",
        "certificados académicos": "Documentos oficiales que acreditan tus estudios y calificaciones.",
        "consorcio": "Grupo de instituciones que organiza conjuntamente un programa de estudios.",
        "carta de motivación": "Texto en el que explicas por qué deseas participar y cómo se relaciona con tus objetivos.",
        "movilidad internacional": "Periodo de estudios o formación en una institución de otro país."
    },
    "alianza": {
        "preselección": "Evaluación inicial de postulantes; no garantiza la obtención de la beca.",
        "institución elegible": "Institución que cumple las condiciones establecidas en las bases de la convocatoria.",
        "vínculo académico": "Relación vigente con tu institución educativa de origen, acreditada mediante documentación.",
        "malla aprobada": "Parte del plan de estudios cuyos cursos ya has aprobado.",
        "convalidación": "Reconocimiento de estudios o créditos realizados en otra institución."
    },
    "canada": {
        "país elegible": "País cuyos ciudadanos pueden participar según las condiciones del programa.",
        "tiempo completo": "Condición de matrícula reconocida como dedicación completa por tu institución.",
        "movilidad": "Periodo temporal de estudios o investigación en otra institución.",
        "solicitud individual directa": "Postulación presentada por el estudiante sin intermediación institucional; este programa exige que la institución canadiense presente la candidatura.",
        "residencia permanente": "Estatus migratorio que permite residir permanentemente en Canadá.",
        "plazos internos": "Fechas fijadas por las instituciones participantes para recibir o tramitar candidaturas."
    },
    "carolina": {
        "título universitario": "Documento que acredita la obtención de un grado o título universitario, según lo que exija el programa.",
        "posgrado": "Estudios posteriores a la formación universitaria inicial, como una maestría o especialización.",
        "formación académica relacionada": "Estudios previos vinculados con el área de conocimiento del programa.",
        "residencia": "País o lugar donde resides, según las condiciones de la convocatoria."
    },
    "talento-peru": {
        "egresado": "Persona que ha concluido sus estudios de secundaria.",
        "modalidad elegida": "Categoría de Beca 18 con requisitos particulares definidos en sus bases.",
        "modalidad ordinaria": "Categoría general de Beca 18; sus condiciones específicas se establecen en las bases vigentes.",
        "condiciones socioeconómicas": "Criterios relacionados con la situación económica y social del hogar, según las bases.",
        "programa elegibles": "La institución y el programa de estudios deben figurar entre las opciones admitidas por la convocatoria."
    },
    "horizonte-escolar": {
        "secundaria reconocida": "Estudios secundarios reconocidos por el Ministerio de Educación.",
        "sede y programa elegibles": "Lugar de estudios y carrera incluidos entre las opciones admitidas por la convocatoria.",
        "declaraciones juradas": "Documentos en los que declaras que la información proporcionada es verdadera."
    },
    "innovacion-salud": {
        "tiempo completo": "Matrícula con dedicación completa según las reglas de la universidad.",
        "MSc o PhD": "MSc significa Master of Science (maestría en ciencias); PhD, Doctor of Philosophy (doctorado).",
        "tesis": "Trabajo de investigación que forma parte de los requisitos del programa de grado.",
        "MSGP": "Medical Sciences Graduate Program, programa de posgrado en ciencias médicas de la Universidad de Alberta.",
        "incompatibilidades": "Restricciones que pueden impedir recibir determinadas ayudas económicas simultáneamente."
    },
    "creatividad-global": {
        "bachillerato o equivalente": "Formación previa equivalente al bachillerato español; IED debe confirmar qué acreditación acepta para estudios realizados en Perú.",
        "portafolio o proyecto creativo": "Conjunto de trabajos propios o propuesta desarrollada conforme a las instrucciones del concurso para demostrar tus capacidades creativas.",
        "entrevista de admisión": "Conversación de evaluación con la institución como parte de su proceso de ingreso."
    }
};
    const terminos = glosariosPorBeca[beca.id] || {};
    ["detalleRequisitosAcademicos", "detalleRequisitosAdicionales"].forEach(idLista => {
        $(idLista).querySelectorAll("li").forEach(li => {
            const texto = li.textContent;
            const relacionados = Object.entries(terminos).filter(([termino]) =>
                texto.toLocaleLowerCase("es").includes(termino.toLocaleLowerCase("es")));
            if (!relacionados.length) return;
            const contenido = document.createElement("div");
            contenido.className = "requisito-con-explicacion";
            const requisito = document.createElement("span");
            requisito.textContent = texto;
            contenido.append(requisito);
            const ayuda = document.createElement("details");
            ayuda.className = "requisito-glosario";
            const resumen = document.createElement("summary");
            resumen.textContent = "ⓘ ¿Qué significa?";
            ayuda.append(resumen);
            relacionados.forEach(([termino, definicion]) => {
                const p = document.createElement("p");
                const nombre = document.createElement("strong");
                nombre.textContent = termino.charAt(0).toUpperCase() + termino.slice(1) + ": ";
                p.append(nombre, document.createTextNode(definicion));
                ayuda.append(p);
            });
            contenido.append(ayuda);
            li.replaceChildren(contenido);
        });
    });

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

    const cobertura = BECALIA_COBERTURA[beca.id];
    Object.entries(cobertura.conceptos).forEach(([tipo, apoyo]) => {
        agregarTarjeta("detalleBeneficiosGrid", apoyos[tipo][0], tipo, apoyo.detalle, "detalle-beneficio");
        const tarjeta = $("detalleBeneficiosGrid").lastElementChild;
        const etiqueta = document.createElement("span");
        etiqueta.className = "cobertura-estado " + apoyo.clase;
        etiqueta.textContent = apoyo.estado;
        tarjeta.insertBefore(etiqueta, tarjeta.querySelector("p"));
    });
    function referenciaCobertura(contenedor) {
        const enlace = document.createElement("a");
        enlace.href = cobertura.fuente; enlace.target = "_blank"; enlace.rel = "noopener noreferrer";
        enlace.className = "cobertura-fuente";
        enlace.textContent = "Consultar información oficial de cobertura ↗";
        $(contenedor).after(enlace);
    }
    referenciaCobertura("detalleBeneficiosGrid");
    agregarTarjeta("detalleGastosGrid", "▣", "Gastos que debes prever", cobertura.gastos, "detalle-gasto");
    Object.entries(cobertura.conceptos).filter(([,apoyo]) => apoyo.clase !== "positivo").forEach(([tipo, apoyo]) => {
        agregarTarjeta("detalleGastosGrid", apoyos[tipo][0], tipo + " · " + apoyo.estado, apoyo.detalle, "detalle-gasto");
    });
    referenciaCobertura("detalleGastosGrid");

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
            BecaliaStorage.getItem(clave) || "[]"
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

                    imagenGatito.innerHTML = `
            <img src="../assets/images/gatito-feliz.png"
                alt="Gatito celebrando tu logro">
        `;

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

                imagenGatito.innerHTML = `
        <img src="../assets/images/gatito-sidebar.png"
            alt="Gatito animándote a continuar">
    `;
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

                BecaliaStorage.setItem(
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
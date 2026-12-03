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
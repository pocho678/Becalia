
/* =========================================
   BECALIA - CENTRO DE AVISOS
   Avisos basados en datos del usuario
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const lista = document.getElementById("avisosLista");
    if (!lista) return;

    const $ = id => document.getElementById(id);

    const catalogo = [
        ...BECALIA_BECAS,
        ...BECALIA_EXPLORAR_EXTRA
    ];

    const mapaBecas = new Map(
        catalogo.map(beca => [beca.id, beca])
    );

    const claveEstado = "becalia_estado_avisos";

    let filtroActual = "todos";

    /* =====================================
       LECTURA SEGURA DEL ALMACENAMIENTO
    ===================================== */

    function leer(clave, valorDefecto = []) {
        try {
            const valor = JSON.parse(
                localStorage.getItem(clave) || "null"
            );

            return valor === null
                ? valorDefecto
                : valor;
        } catch {
            return valorDefecto;
        }
    }

    function guardar(clave, valor) {
        try {
            localStorage.setItem(
                clave,
                JSON.stringify(valor)
            );
            return true;
        } catch {
            return false;
        }
    }

    function obtenerEstado() {
        const datos = leer(claveEstado, {});

        return datos &&
            typeof datos === "object" &&
            !Array.isArray(datos)
            ? datos
            : {};
    }

    /* =====================================
       FECHAS
    ===================================== */

    function hoyISO() {
        const fecha = new Date();

        const anio = fecha.getFullYear();
        const mes = String(fecha.getMonth() + 1)
            .padStart(2, "0");
        const dia = String(fecha.getDate())
            .padStart(2, "0");

        return `${anio}-${mes}-${dia}`;
    }

    function fechaValida(iso) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(iso || "")) {
            return false;
        }

        const [anio, mes, dia] = iso.split("-").map(Number);
        const fecha = new Date(Date.UTC(anio, mes - 1, dia));

        return fecha.getUTCFullYear() === anio &&
            fecha.getUTCMonth() === mes - 1 &&
            fecha.getUTCDate() === dia;
    }

    function diasHasta(iso) {
        if (!fechaValida(iso)) return Infinity;

        const convertir = texto => {
            const [anio, mes, dia] =
                texto.split("-").map(Number);

            return Date.UTC(anio, mes - 1, dia);
        };

        return Math.round(
            (convertir(iso) - convertir(hoyISO())) /
            86400000
        );
    }

    function fechaLegible(iso) {
        if (!fechaValida(iso)) return "";

        const [anio, mes, dia] =
            iso.split("-").map(Number);

        return new Intl.DateTimeFormat("es-PE", {
            day: "numeric",
            month: "long",
            year: "numeric",
            timeZone: "UTC"
        }).format(
            new Date(Date.UTC(anio, mes - 1, dia))
        );
    }

    function plazoTexto(dias) {
        if (dias === 0) return "Hoy";
        if (dias === 1) return "Mañana";
        return `En ${dias} días`;
    }

    /* =====================================
       CREAR AVISOS
    ===================================== */

    function generarAvisos() {

        const avisos = [];

        const agregar = aviso => {
            avisos.push(aviso);
        };

        /* EVENTOS DEL CALENDARIO */

        const eventos = leer("becalia_eventos", []);

        if (Array.isArray(eventos)) {

            eventos.forEach(evento => {
                if (
                    !evento ||
                    !fechaValida(evento.fecha) ||
                    evento.completado
                ) return;

                const dias = diasHasta(evento.fecha);

                if (dias < 0 || dias > 7) return;

                const titulo = String(
                    evento.titulo || "Actividad pendiente"
                );

                const identificador = String(
                    evento.id ||
                    `${titulo}-${evento.fecha}`
                );

                agregar({
                    id: `cal-${identificador}-${evento.fecha}`,
                    categoria: "fecha",
                    tipo: dias <= 2 ? "urgente" : "normal",
                    icono: "▣",
                    etiqueta: "Calendario",
                    tiempo: plazoTexto(dias),
                    titulo: dias === 0
                        ? "Tienes una actividad para hoy"
                        : "Se acerca una actividad",
                    descripcion:
                        `${titulo}. Fecha: ${fechaLegible(evento.fecha)}.`,
                    enlace: "calendario.html",
                    textoEnlace: "Abrir calendario →",
                    dias
                });
            });
        }

        /* BECAS GUARDADAS Y POSTULACIONES */

        const guardadas = leer("becalia_guardadas", []);
        const postulaciones = leer(
            "becalia_postulaciones",
            []
        );

        const becasSeguidas = new Set();

        if (Array.isArray(guardadas)) {
            guardadas.forEach(id => {
                if (typeof id === "string") {
                    becasSeguidas.add(id);
                }
            });
        }

        if (Array.isArray(postulaciones)) {
            postulaciones.forEach(registro => {
                const id = typeof registro === "string"
                    ? registro
                    : registro?.becaId ||
                      registro?.idBeca ||
                      registro?.id;

                if (typeof id === "string") {
                    becasSeguidas.add(id);
                }
            });
        }

        /* FECHAS DEL CATÁLOGO */

        becasSeguidas.forEach(id => {
            const beca = mapaBecas.get(id);
            if (!beca) return;

            const cierre =
                BECALIA_DATOS_FILTROS[id]?.fechaCierre;

            if (!fechaValida(cierre)) return;

            const dias = diasHasta(cierre);

            if (dias < 0 || dias > 21) return;

            agregar({
                id: `cierre-${id}-${cierre}`,
                categoria: "fecha",
                tipo: dias <= 7 ? "urgente" : "normal",
                icono: "◷",
                etiqueta: "Cierre de beca",
                tiempo: plazoTexto(dias),
                titulo: `Cierre de ${beca.nombre}`,
                descripcion:
                    `Fecha registrada: ${fechaLegible(cierre)}. ` +
                    "Revisa tu postulación antes del cierre.",
                enlace:
                    `detalle.html?beca=${encodeURIComponent(id)}`,
                textoEnlace: "Ver oportunidad →",
                dias
            });
        });

        /* AVANCES EN MI PREPARACIÓN */

        if (Array.isArray(postulaciones)) {

            postulaciones.forEach(registro => {

                if (
                    !registro ||
                    typeof registro !== "object"
                ) return;

                const id =
                    registro.becaId ||
                    registro.idBeca ||
                    registro.id;

                const beca = mapaBecas.get(id);
                if (!beca) return;

                if (registro.estado === "enviada") {
                    agregar({
                        id: `envio-${id}-${registro.fechaEnvio || ""}`,
                        categoria: "postulacion",
                        tipo: "normal",
                        icono: "↗",
                        etiqueta: "Postulación",
                        tiempo: "Registrada",
                        titulo: "Postulación marcada como enviada",
                        descripcion:
                            `Registraste el envío de ${beca.nombre}. ` +
                            "Puedes seguir su estado en Mi preparación.",
                        enlace: "preparacion.html",
                        textoEnlace: "Ver seguimiento →",
                        dias: 100
                    });
                }

                if (registro.estado === "resultado") {

                    const seleccionada =
                        registro.resultado === "seleccionada";

                    agregar({
                        id:
                            `resultado-${id}-` +
                            `${registro.resultado || "registrado"}`,
                        categoria: "postulacion",
                        tipo: seleccionada ? "logro" : "normal",
                        icono: seleccionada ? "✦" : "✓",
                        etiqueta: "Resultado registrado",
                        tiempo: "Mi preparación",
                        titulo: seleccionada
                            ? `¡Felicidades por ${beca.nombre}!`
                            : `Resultado de ${beca.nombre}`,
                        descripcion: seleccionada
                            ? "Marcaste tu postulación como seleccionada."
                            : "Registraste el resultado de tu postulación.",
                        enlace: "preparacion.html",
                        textoEnlace: "Ver mi preparación →",
                        dias: 100
                    });
                }
            });
        }

        /* DOCUMENTOS COMPLETADOS */

        const cantidadDocumentos = {
            mext: 6,
            erasmus: 6,
            alianza: 5,
            canada: 5,
            carolina: 5,
            "talento-peru": 5,
            "horizonte-escolar": 4,
            "innovacion-salud": 5,
            "creatividad-global": 5
        };

        becasSeguidas.forEach(id => {
            const beca = mapaBecas.get(id);
            const total = cantidadDocumentos[id];

            if (!beca || !total) return;

            const marcados = leer(
                `becalia_documentos_${id}`,
                []
            );

            if (!Array.isArray(marcados)) return;

            const validos = new Set(
                marcados.filter(indice =>
                    Number.isInteger(indice) &&
                    indice >= 0 &&
                    indice < total
                )
            );

            if (validos.size !== total) return;

            agregar({
                id: `documentos-${id}`,
                categoria: "postulacion",
                tipo: "logro",
                icono: "✓",
                etiqueta: "Documentos",
                tiempo: "Completado",
                titulo: "¡Documentos preparados!",
                descripcion:
                    `Completaste la lista de documentos ` +
                    `de ${beca.nombre}.`,
                enlace:
                    `detalle.html?beca=${encodeURIComponent(id)}`,
                textoEnlace: "Revisar documentos →",
                dias: 100
            });
        });

        /* ORDENAR: PRIMERO LOS PLAZOS CERCANOS */

        avisos.sort((a, b) =>
            a.dias - b.dias ||
            a.titulo.localeCompare(b.titulo, "es")
        );

        return avisos;
    }

    /* =====================================
       CREAR ELEMENTOS
    ===================================== */

    function crear(tag, clase, texto) {
        const elemento = document.createElement(tag);

        if (clase) elemento.className = clase;

        if (texto !== undefined) {
            elemento.textContent = texto;
        }

        return elemento;
    }

    /* =====================================
       CAMBIAR ESTADO DE UN AVISO
    ===================================== */

    function actualizarEstado(id, cambios) {
        const estados = obtenerEstado();

        estados[id] = {
            ...(estados[id] || {}),
            ...cambios
        };

        if (guardar(claveEstado, estados)) {
            renderizar();
        }
    }

    function marcarTodos() {
        const estados = obtenerEstado();

        generarAvisos().forEach(aviso => {
            if (estados[aviso.id]?.descartado) return;

            estados[aviso.id] = {
                ...(estados[aviso.id] || {}),
                leido: true
            };
        });

        if (guardar(claveEstado, estados)) {
            renderizar();
        }
    }

    /* =====================================
       TARJETAS
    ===================================== */

    function crearTarjeta(aviso, leido) {

        const tarjeta = crear(
            "article",
            "aviso-tarjeta " + aviso.tipo
        );

        if (!leido) {
            tarjeta.classList.add("no-leido");
        }

        const icono = crear(
            "span",
            "aviso-icono",
            aviso.icono
        );

        icono.setAttribute("aria-hidden", "true");

        const cuerpo = crear("div", "aviso-cuerpo");

        const meta = crear("div", "aviso-meta");

        meta.append(
            crear(
                "span",
                "aviso-categoria",
                aviso.etiqueta
            ),
            crear(
                "span",
                "aviso-tiempo",
                aviso.tiempo
            )
        );

        if (!leido) {
            meta.appendChild(
                crear("span", "aviso-nuevo", "Nuevo")
            );
        }

        cuerpo.append(
            meta,
            crear("h3", "", aviso.titulo),
            crear("p", "", aviso.descripcion)
        );

        const enlace = crear(
            "a",
            "aviso-ir",
            aviso.textoEnlace
        );

        enlace.href = aviso.enlace;

        enlace.addEventListener("click", () => {
            const estados = obtenerEstado();

            estados[aviso.id] = {
                ...(estados[aviso.id] || {}),
                leido: true
            };

            guardar(claveEstado, estados);
        });

        cuerpo.appendChild(enlace);

        const acciones = crear(
            "div",
            "aviso-acciones"
        );

        const leer = crear(
            "button",
            "aviso-accion",
            leido ? "Marcar sin leer" : "Marcar leído"
        );

        leer.type = "button";

        leer.setAttribute(
            "aria-label",
            (leido ? "Marcar sin leer: " : "Marcar leído: ") +
            aviso.titulo
        );

        leer.addEventListener("click", () => {
            actualizarEstado(aviso.id, {
                leido: !leido
            });
        });

        const descartar = crear(
            "button",
            "aviso-accion quitar",
            "Descartar"
        );

        descartar.type = "button";

        descartar.setAttribute(
            "aria-label",
            "Descartar: " + aviso.titulo
        );

        descartar.addEventListener("click", () => {
            actualizarEstado(aviso.id, {
                descartado: true
            });
        });

        acciones.append(leer, descartar);

        tarjeta.append(icono, cuerpo, acciones);

        return tarjeta;
    }

    /* =====================================
       RENDERIZAR AVISOS
    ===================================== */

    function renderizar() {

        const estados = obtenerEstado();

        const avisos = generarAvisos().filter(
            aviso => !estados[aviso.id]?.descartado
        );

        const noLeidos = avisos.filter(
            aviso => !estados[aviso.id]?.leido
        );

        const urgentes = avisos.filter(
            aviso => aviso.tipo === "urgente"
        );

        $("avisosTotal").textContent = avisos.length;

        $("avisosNoLeidos").textContent =
            noLeidos.length;

        $("avisosUrgentes").textContent =
            urgentes.length;

        $("avisosFiltroTodos").textContent =
            avisos.length;

        $("avisosFiltroNoLeidos").textContent =
            noLeidos.length;

        $("avisosMarcarTodos").disabled =
            noLeidos.length === 0;

        const filtrados = avisos.filter(aviso => {

            if (filtroActual === "no-leidos") {
                return !estados[aviso.id]?.leido;
            }

            if (
                filtroActual === "fecha" ||
                filtroActual === "postulacion"
            ) {
                return aviso.categoria === filtroActual;
            }

            return true;
        });

        lista.replaceChildren();

        filtrados.forEach(aviso => {
            lista.appendChild(
                crearTarjeta(
                    aviso,
                    Boolean(estados[aviso.id]?.leido)
                )
            );
        });

        $("avisosVacio").hidden =
            avisos.length !== 0;

        $("avisosSinResultados").hidden =
            avisos.length === 0 ||
            filtrados.length !== 0;

        lista.hidden = filtrados.length === 0;

        document.querySelectorAll(
            ".avisos-filtro"
        ).forEach(boton => {

            const activo =
                boton.dataset.filtro === filtroActual;

            boton.classList.toggle("active", activo);

            boton.setAttribute(
                "aria-pressed",
                String(activo)
            );
        });
    }

    /* =====================================
       EVENTOS
    ===================================== */

    document.querySelectorAll(
        ".avisos-filtro"
    ).forEach(boton => {

        boton.addEventListener("click", () => {
            filtroActual = boton.dataset.filtro;
            renderizar();
        });
    });

    $("avisosMarcarTodos").addEventListener(
        "click",
        marcarTodos
    );

    $("avisosVerTodos").addEventListener(
        "click",
        () => {
            filtroActual = "todos";
            renderizar();
        }
    );

    window.addEventListener("pageshow", renderizar);

    window.addEventListener("storage", evento => {
        if (
            evento.key === "becalia_eventos" ||
            evento.key === "becalia_postulaciones" ||
            evento.key === "becalia_guardadas" ||
            evento.key === claveEstado ||
            evento.key?.startsWith("becalia_documentos_")
        ) {
            renderizar();
        }
    });

    renderizar();
});

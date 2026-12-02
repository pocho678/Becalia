
/* =========================================
   BECALIA - MI PREPARACIÓN
   Seguimiento de postulaciones
========================================= */

const BecaliaPreparacion = {

    clave: "becalia_postulaciones",

    obtener() {
        try {
            const datos = JSON.parse(
                localStorage.getItem(this.clave) || "[]"
            );

            return Array.isArray(datos) ? datos : [];
        } catch {
            return [];
        }
    },

    guardar(postulaciones) {
        try {
            localStorage.setItem(
                this.clave,
                JSON.stringify(postulaciones)
            );

            document.dispatchEvent(
                new CustomEvent("becalia:postulaciones-cambiadas")
            );

            return true;
        } catch {
            return false;
        }
    },

    actualizarInicio() {
        const postulaciones = this.obtener();

        const contador =
            document.getElementById("totalPostulaciones");

        const vacio =
            document.getElementById("preparacionVacia");

        const contenido =
            document.getElementById("preparacionContenido");

        if (contador) {
            contador.textContent = postulaciones.length;
        }

        if (!vacio || !contenido) return;

        vacio.hidden = postulaciones.length > 0;
        contenido.hidden = postulaciones.length === 0;

        if (postulaciones.length > 0) {
            contenido.replaceChildren();

            const mensaje = document.createElement("p");

            mensaje.textContent =
                `Tienes ${postulaciones.length} ` +
                `postulación(es) registradas.`;

            contenido.appendChild(mensaje);
        }
    }
};

document.addEventListener("DOMContentLoaded", () => {

    // Sigue funcionando en Inicio.
    BecaliaPreparacion.actualizarInicio();

    // Solo continuar si estamos en Mi preparación.
    const grid = document.getElementById("prepGrid");
    if (!grid) return;

    const $ = id => document.getElementById(id);

    const catalogo = [
        ...BECALIA_BECAS,
        ...BECALIA_EXPLORAR_EXTRA
    ];

    const becasPorId = new Map(
        catalogo.map(beca => [beca.id, beca])
    );

    const datosBecas = BECALIA_DATOS_FILTROS;

    const formulario = $("prepFormulario");
    const elegir = $("prepElegirBeca");
    const aviso = $("prepAviso");

    const vacio = $("prepVacio");
    const sinResultados = $("prepSinResultados");

    const filtroBotones = [
        ...document.querySelectorAll(".preparar-filtro")
    ];

    let filtroActual = "todas";

    /* =====================================
       DOCUMENTOS REGISTRADOS EN DETALLE
    ===================================== */

    // Cantidades según las listas que utiliza
    // actualmente el módulo Detalle.

    const cantidadesDocumentos = {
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

    function progresoDocumentos(id) {

        const total = cantidadesDocumentos[id] || 0;

        let marcados = [];

        try {
            const valor = JSON.parse(
                localStorage.getItem(
                    "becalia_documentos_" + id
                ) || "[]"
            );

            if (Array.isArray(valor)) {
                marcados = valor;
            }
        } catch {
            marcados = [];
        }

        const completos = new Set(
            marcados.filter(indice =>
                Number.isInteger(indice) &&
                indice >= 0 &&
                indice < total
            )
        ).size;

        const porcentaje = total
            ? Math.round(completos / total * 100)
            : 0;

        return {
            completos,
            total,
            porcentaje
        };
    }

    /* =====================================
       NORMALIZAR REGISTROS ANTERIORES
    ===================================== */

    function obtenerPostulaciones() {

        const registros = BecaliaPreparacion.obtener();

        const normalizados = registros.map(registro => {

            // Compatibilidad con registros guardados
            // únicamente como identificadores.

            if (typeof registro === "string") {
                return {
                    becaId: registro,
                    estado: "preparando",
                    fechaInicio: "",
                    fechaEnvio: "",
                    fechaResultado: "",
                    resultado: ""
                };
            }

            if (!registro || typeof registro !== "object") {
                return null;
            }

            const becaId =
                registro.becaId ||
                registro.idBeca ||
                registro.id;

            return {
                becaId,
                estado: ["preparando", "enviada", "resultado"]
                    .includes(registro.estado)
                    ? registro.estado
                    : "preparando",

                fechaInicio: registro.fechaInicio || "",
                fechaEnvio: registro.fechaEnvio || "",
                fechaResultado: registro.fechaResultado || "",

                resultado: registro.resultado || ""
            };
        });

        // Ignorar identificadores que ya no están
        // presentes en el catálogo.

        const vistos = new Set();

        return normalizados.filter(registro => {

            if (!registro || !becasPorId.has(registro.becaId)) {
                return false;
            }

            if (vistos.has(registro.becaId)) {
                return false;
            }

            vistos.add(registro.becaId);
            return true;
        });
    }

    function guardarPostulaciones(registros) {

        const guardado =
            BecaliaPreparacion.guardar(registros);

        if (guardado) {
            BecaliaPreparacion.actualizarInicio();
            renderizar();
        } else {
            mostrarAviso(
                "No se pudieron guardar los cambios."
            );
        }
    }

    /* =====================================
       FUNCIONES AUXILIARES
    ===================================== */

    function crear(etiqueta, clase, texto) {

        const elemento =
            document.createElement(etiqueta);

        if (clase) elemento.className = clase;

        if (texto !== undefined) {
            elemento.textContent = texto;
        }

        return elemento;
    }

    function hoyISO() {
        const fecha = new Date();

        const anio = fecha.getFullYear();

        const mes = String(
            fecha.getMonth() + 1
        ).padStart(2, "0");

        const dia = String(
            fecha.getDate()
        ).padStart(2, "0");

        return `${anio}-${mes}-${dia}`;
    }

    function fechaLegible(fecha) {
        if (!fecha) return "";

        const [anio, mes, dia] =
            fecha.split("-").map(Number);

        return new Intl.DateTimeFormat("es-PE", {
            day: "numeric",
            month: "short",
            year: "numeric"
        }).format(new Date(anio, mes - 1, dia));
    }

    function mostrarAviso(texto) {
        aviso.textContent = texto;
    }

    /* =====================================
       SELECCIONAR UNA BECA
    ===================================== */

    function llenarSelector() {

        elegir.replaceChildren();

        const opcionInicial = crear(
            "option",
            "",
            "Selecciona una beca"
        );

        opcionInicial.value = "";
        elegir.appendChild(opcionInicial);

        const registros = obtenerPostulaciones();

        const existentes = new Set(
            registros.map(r => r.becaId)
        );

        let guardadas = [];

        try {
            const valor = JSON.parse(
                localStorage.getItem("becalia_guardadas") || "[]"
            );

            if (Array.isArray(valor)) {
                guardadas = valor;
            }
        } catch {
            guardadas = [];
        }

        // Las becas guardadas aparecen primero.
        const ordenadas = [...catalogo].sort((a, b) => {
            const ag = guardadas.includes(a.id) ? 0 : 1;
            const bg = guardadas.includes(b.id) ? 0 : 1;

            return ag - bg ||
                a.nombre.localeCompare(b.nombre, "es");
        });

        ordenadas.forEach(beca => {

            if (existentes.has(beca.id)) return;

            const opcion = crear(
                "option",
                "",
                beca.nombre
            );

            opcion.value = beca.id;
            elegir.appendChild(opcion);
        });

        if (elegir.options.length === 1) {
            opcionInicial.textContent =
                "Ya agregaste todas las becas";
        }
    }

    formulario.addEventListener("submit", evento => {

        evento.preventDefault();

        const id = elegir.value;
        if (!id || !becasPorId.has(id)) return;

        const registros = obtenerPostulaciones();

        if (registros.some(r => r.becaId === id)) {
            mostrarAviso(
                "Esta beca ya está en tus postulaciones."
            );
            return;
        }

        registros.push({
            becaId: id,
            estado: "preparando",
            fechaInicio: hoyISO(),
            fechaEnvio: "",
            fechaResultado: "",
            resultado: ""
        });

        filtroActual = "todas";

        guardarPostulaciones(registros);
        mostrarAviso("Postulación añadida correctamente.");

        llenarSelector();
        actualizarFiltros();
    });

    /* =====================================
       CREAR LÍNEA DE TIEMPO
    ===================================== */

    function crearLineaTiempo(registro) {

        const contenedor = crear(
            "ol",
            "preparar-linea-tiempo"
        );

        const etapas = [
            {
                nombre: "Preparación",
                fecha: registro.fechaInicio,
                activa: true
            },
            {
                nombre: "Enviada",
                fecha: registro.fechaEnvio,
                activa: registro.estado !== "preparando"
            },
            {
                nombre: "Resultado",
                fecha: registro.fechaResultado,
                activa: registro.estado === "resultado"
            }
        ];

        etapas.forEach((etapa, indice) => {

            const item = crear(
                "li",
                "preparar-etapa"
            );

            if (etapa.activa) {
                item.classList.add("completada");
            }

            const circulo = crear(
                "span",
                "preparar-etapa-circulo",
                etapa.activa ? "✓" : String(indice + 1)
            );

            circulo.setAttribute("aria-hidden", "true");

            const informacion = crear(
                "div",
                "preparar-etapa-informacion"
            );

            informacion.appendChild(
                crear("strong", "", etapa.nombre)
            );

            informacion.appendChild(
                crear(
                    "small",
                    "",
                    etapa.fecha
                        ? fechaLegible(etapa.fecha)
                        : "Pendiente"
                )
            );

            item.append(circulo, informacion);
            contenedor.appendChild(item);
        });

        return contenedor;
    }

    /* =====================================
       CREAR TARJETA DE POSTULACIÓN
    ===================================== */

    function crearTarjeta(registro) {

        const beca = becasPorId.get(registro.becaId);
        const progreso = progresoDocumentos(beca.id);

        const tarjeta = crear(
            "article",
            "preparar-tarjeta"
        );

        const cabecera = crear(
            "div",
            "preparar-tarjeta-cabecera"
        );

        /* CUADRADO PARA FOTO */

        const imagen = crear(
            "div",
            "preparar-imagen-vacia"
        );

        imagen.setAttribute(
            "aria-label",
            `Espacio para imagen de ${beca.nombre}`
        );

        // Más adelante reemplazaremos este
        // espacio con el PNG correspondiente.

        const informacion = crear(
            "div",
            "preparar-tarjeta-informacion"
        );

        const estadoTexto = {
            preparando: "En preparación",
            enviada: "Enviada",
            resultado:
                registro.resultado === "seleccionada"
                    ? "Seleccionada"
                    : registro.resultado === "no-seleccionada"
                        ? "No seleccionada"
                        : "Con resultado"
        };

        const estado = crear(
            "span",
            "preparar-estado " + registro.estado,
            estadoTexto[registro.estado]
        );

        const titulo = crear(
            "h3",
            "",
            beca.nombre
        );

        const institucion = crear(
            "p",
            "preparar-institucion",
            beca.institucion + " · " + beca.pais
        );

        informacion.append(
            estado,
            titulo,
            institucion
        );

        cabecera.append(imagen, informacion);

        /* PROGRESO DE DOCUMENTOS */

        const documentoCaja = crear(
            "div",
            "preparar-documentos"
        );

        const progresoCabecera = crear(
            "div",
            "preparar-documentos-cabecera"
        );

        progresoCabecera.append(
            crear("strong", "", "Documentos preparados"),
            crear(
                "span",
                "",
                `${progreso.completos} de ${progreso.total}`
            )
        );

        const barra = crear(
            "div",
            "preparar-barra"
        );

        const relleno = crear(
            "div",
            "preparar-barra-relleno"
        );

        relleno.style.width =
            progreso.porcentaje + "%";

        barra.appendChild(relleno);

        const avanceTexto = crear(
            "p",
            "",
            progreso.porcentaje === 100
                ? "¡Todos tus documentos están listos!"
                : `Avance de documentos: ${progreso.porcentaje}%`
        );

        documentoCaja.append(
            progresoCabecera,
            barra,
            avanceTexto
        );

        /* LÍNEA DE TIEMPO */

        const timelineTitulo = crear(
            "h4",
            "preparar-timeline-titulo",
            "Historial de mi postulación"
        );

        const timeline = crearLineaTiempo(registro);

        /* ACCIONES */

        const acciones = crear(
            "div",
            "preparar-tarjeta-acciones"
        );

        const verBeca = crear(
            "a",
            "preparar-enlace",
            "Ver oportunidad"
        );

        verBeca.href =
            `detalle.html?beca=${encodeURIComponent(beca.id)}`;

        acciones.appendChild(verBeca);

        function botonAccion(accion, texto, clase) {

            const boton = crear(
                "button",
                clase,
                texto
            );

            boton.type = "button";
            boton.dataset.accion = accion;
            boton.dataset.id = beca.id;

            return boton;
        }

        if (registro.estado === "preparando") {

            acciones.appendChild(
                botonAccion(
                    "enviar",
                    "Marcar como enviada ✓",
                    "preparar-boton"
                )
            );

        } else if (registro.estado === "enviada") {

            acciones.appendChild(
                botonAccion(
                    "seleccionada",
                    "Seleccionada",
                    "preparar-boton"
                )
            );

            acciones.appendChild(
                botonAccion(
                    "no-seleccionada",
                    "No seleccionada",
                    "preparar-boton-secundario"
                )
            );

        } else {

            const resultado = crear(
                "p",
                "preparar-resultado",
                registro.resultado === "seleccionada"
                    ? "¡Felicitaciones por tu resultado!"
                    : "Puedes explorar nuevas oportunidades."
            );

            acciones.appendChild(resultado);

            acciones.appendChild(
                botonAccion(
                    "editar-resultado",
                    "Cambiar resultado",
                    "preparar-boton-secundario"
                )
            );
        }

        const opciones = crear(
            "div",
            "preparar-tarjeta-opciones"
        );

        if (registro.estado === "enviada") {
            opciones.appendChild(
                botonAccion(
                    "volver",
                    "Volver a preparación",
                    "preparar-opcion"
                )
            );
        }

        opciones.appendChild(
            botonAccion(
                "eliminar",
                "Eliminar seguimiento",
                "preparar-opcion eliminar"
            )
        );

        tarjeta.append(
            cabecera,
            documentoCaja,
            timelineTitulo,
            timeline,
            acciones,
            opciones
        );

        return tarjeta;
    }

    /* =====================================
       ESTADÍSTICAS Y FILTROS
    ===================================== */

    function actualizarEstadisticas(registros) {

        $("prepTotal").textContent = registros.length;

        $("prepPreparando").textContent =
            registros.filter(r =>
                r.estado === "preparando"
            ).length;

        $("prepEnviadas").textContent =
            registros.filter(r =>
                r.estado === "enviada"
            ).length;

        $("prepFinalizadas").textContent =
            registros.filter(r =>
                r.estado === "resultado"
            ).length;
    }

    function actualizarFiltros() {

        filtroBotones.forEach(boton => {

            const activo =
                boton.dataset.filtro === filtroActual;

            boton.classList.toggle("active", activo);

            boton.setAttribute(
                "aria-pressed",
                String(activo)
            );
        });
    }

    function renderizar() {

        const registros = obtenerPostulaciones();

        actualizarEstadisticas(registros);
        actualizarFiltros();

        const filtrados = registros.filter(registro =>
            filtroActual === "todas" ||
            registro.estado === filtroActual
        );

        grid.replaceChildren();

        filtrados.forEach(registro => {
            grid.appendChild(
                crearTarjeta(registro)
            );
        });

        vacio.hidden = registros.length !== 0;

        sinResultados.hidden =
            registros.length === 0 ||
            filtrados.length !== 0;

        grid.hidden = filtrados.length === 0;

        llenarSelector();
    }

    filtroBotones.forEach(boton => {

        boton.addEventListener("click", () => {

            filtroActual = boton.dataset.filtro;

            actualizarFiltros();
            renderizar();
        });
    });

    $("prepVerTodas").addEventListener("click", () => {
        filtroActual = "todas";
        renderizar();
    });

    /* =====================================
       CAMBIAR ESTADO DE POSTULACIÓN
    ===================================== */

    grid.addEventListener("click", evento => {

        const boton = evento.target.closest(
            "button[data-accion]"
        );

        if (!boton) return;

        const id = boton.dataset.id;
        const accion = boton.dataset.accion;

        const registros = obtenerPostulaciones();

        const registro = registros.find(
            elemento => elemento.becaId === id
        );

        if (!registro) return;

        if (accion === "eliminar") {

            const confirmar = window.confirm(
                "¿Eliminar el seguimiento de esta beca? " +
                "No se borrarán sus documentos guardados."
            );

            if (!confirmar) return;

            guardarPostulaciones(
                registros.filter(r => r.becaId !== id)
            );

            mostrarAviso("Seguimiento eliminado.");
            return;
        }

        if (accion === "enviar" &&
            registro.estado === "preparando") {

            registro.estado = "enviada";
            registro.fechaEnvio = hoyISO();

        } else if (
            accion === "seleccionada" ||
            accion === "no-seleccionada"
        ) {

            if (registro.estado !== "enviada") return;

            registro.estado = "resultado";
            registro.resultado = accion;
            registro.fechaResultado = hoyISO();

        } else if (
            accion === "volver" &&
            registro.estado === "enviada"
        ) {

            registro.estado = "preparando";
            registro.fechaEnvio = "";
            registro.fechaResultado = "";
            registro.resultado = "";

        } else if (
            accion === "editar-resultado" &&
            registro.estado === "resultado"
        ) {

            registro.estado = "enviada";
            registro.fechaResultado = "";
            registro.resultado = "";

        } else {
            return;
        }

        guardarPostulaciones(registros);

        mostrarAviso("Estado actualizado correctamente.");
    });

    /* =====================================
       ACTUALIZAR AL VOLVER DESDE DETALLE
    ===================================== */

    window.addEventListener("pageshow", renderizar);

    renderizar();
});

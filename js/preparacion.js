
/* =========================================
   BECALIA - MI PREPARACIÓN
   Seguimiento de postulaciones
========================================= */

const BecaliaPreparacion = {

    clave: "becalia_postulaciones",

    obtener() {
        try {
            const datos = JSON.parse(
                BecaliaStorage.getItem(this.clave) || "[]"
            );

            return Array.isArray(datos) ? datos : [];
        } catch {
            return [];
        }
    },

    guardar(postulaciones) {
        try {
            BecaliaStorage.setItem(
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

    // Actualizar el módulo de Inicio.

    BecaliaPreparacion.actualizarInicio();

    // Solo continuar en Mi preparación.

    const grid = document.getElementById("prepGrid");

    if (!grid) return;

    const $ = id => document.getElementById(id);

    /* =====================================
       CATÁLOGO DE TODAS LAS BECAS
    ===================================== */

    const catalogo = [
        ...BECALIA_BECAS,
        ...BECALIA_EXPLORAR_EXTRA
    ];

    const becasPorId = new Map(
        catalogo.map(beca => [beca.id, beca])
    );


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

    function leerJSON(clave, alternativa) {
        try { return JSON.parse(BecaliaStorage.getItem(clave)) ?? alternativa; }
        catch { return alternativa; }
    }

    const estadosTarea = ["pendiente", "proceso", "completado"];
    const etiquetasTarea = { pendiente: "Pendiente", proceso: "En proceso", completado: "Completado" };

    function obtenerPlan(id) {
        const info = BECALIA_INFORMACION[id];
        const guardado = leerJSON("becalia_plan_" + id, {});
        const estados = guardado && typeof guardado === "object" ? guardado : {};
        const documentos = leerJSON("becalia_documentos_" + id, []);
        const marcados = Array.isArray(documentos) ? documentos : [];
        const tareas = [];
        for (const [grupo, lista] of Object.entries({ requisitos: info.requisitos, adicionales: info.adicionales, documentos: info.documentos })) {
            lista.forEach((texto, indice) => {
                const clave = grupo + "-" + indice;
                let estado = estadosTarea.includes(estados[clave]) ? estados[clave] : "pendiente";
                if (grupo === "documentos") estado = marcados.includes(indice) ? "completado" : estado === "proceso" ? "proceso" : "pendiente";
                tareas.push({ clave, grupo, indice, texto, estado });
            });
        }
        return { info, tareas, estados, marcados };
    }

    function cambiarTarea(id, tarea, estado) {
        const plan = obtenerPlan(id);
        plan.estados[tarea.clave] = estado;
        try {
            if (tarea.grupo === "documentos") {
                const marcados = new Set(plan.marcados);
                if (estado === "completado") marcados.add(tarea.indice);
                else marcados.delete(tarea.indice);
                BecaliaStorage.setItem("becalia_documentos_" + id, JSON.stringify([...marcados]));
            }
            BecaliaStorage.setItem("becalia_plan_" + id, JSON.stringify(plan.estados));
            return true;
        } catch { return false; }
    }

    function guiaTarea(tarea) {
        const texto = tarea.texto.toLowerCase();
        if (/idioma|inglés|japonés/.test(texto)) return "Consulta el nivel y certificado admitidos por el programa; reserva la evaluación si aún no lo tienes.";
        if (/pasaporte|identidad|dni/.test(texto)) return "Comprueba la vigencia y que tus datos coincidan con los de la solicitud.";
        if (/nota|historial|calificaciones|certificad|título|matrícula|estudios previos/.test(texto)) return "Solicita la constancia o certificado a tu institución y verifica el formato y los criterios exigidos.";
        if (/motivación|recomendación|referencias/.test(texto)) return "Prepara el documento con anticipación y revisa las instrucciones del programa antes de enviarlo.";
        if (/portafolio|propuesta|plan de/.test(texto)) return "Organiza tus evidencias, prepara un borrador y contrástalo con los criterios de la convocatoria.";
        if (/formulario|solicitud/.test(texto)) return "Completa los campos solicitados y revisa los datos antes de enviar.";
        if (tarea.grupo === "documentos") return "Obtén el documento, revisa su vigencia, formato y contenido, y conserva una copia lista para adjuntar.";
        return "Revisa las condiciones oficiales, reúne una evidencia que demuestre que las cumples y confirma si necesitas algún trámite adicional.";
    }

    const planesAbiertos = new Set();
    function crearPlan(beca) {
        const panel = crear("section", "preparar-plan");
        const plan = obtenerPlan(beca.id);
        const resumen = crear("div", "preparar-documentos");
        const cabecera = crear("div", "preparar-documentos-cabecera");
        const contador = crear("span");
        cabecera.append(crear("strong", "", "Preparación verificada por ti"), contador);
        const barra = crear("div", "preparar-barra");
        barra.setAttribute("role", "progressbar");
        barra.setAttribute("aria-label", "Avance de requisitos y documentos");
        barra.setAttribute("aria-valuemin", "0");
        barra.setAttribute("aria-valuemax", "100");
        const relleno = crear("div", "preparar-barra-relleno");
        barra.append(relleno);
        const siguiente = crear("p", "preparar-siguiente");
        siguiente.setAttribute("aria-live", "polite");
        const plazo = crear("p", "preparar-plazo");
        const dias = Math.round((new Date(plan.info.cierre + "T00:00:00") - new Date(hoyISO() + "T00:00:00")) / 86400000);
        plazo.textContent = !plan.info.cierre ? "Cierre: consulta la fuente oficial" : `Cierre: ${fechaLegible(plan.info.cierre)} · ${dias < 0 ? "Plazo vencido" : dias === 0 ? "Cierra hoy" : dias + " días restantes"}`;
        if (dias <= 7) plazo.classList.add("prioritario");
        const pendientes = crear("p", "preparar-siguiente");
        resumen.append(cabecera, barra, plazo, siguiente, pendientes);
        const detalle = crear("details", "preparar-plan-detalle");
        detalle.open = planesAbiertos.has(beca.id);
        const titulo = crear("summary", "", "Revisar requisitos y documentos");
        detalle.append(titulo);
        detalle.addEventListener("toggle", () => { if (detalle.open) planesAbiertos.add(beca.id); else planesAbiertos.delete(beca.id); });
        const grupos = { requisitos: "Requisitos académicos", adicionales: "Condiciones adicionales", documentos: "Documentos de postulación" };
        const controles = new Map();
        function refrescar() {
            const actual = obtenerPlan(beca.id);
            const listos = actual.tareas.filter(t => t.estado === "completado").length;
            const total = actual.tareas.length;
            let eventos = []; try { eventos = JSON.parse(BecaliaStorage.getItem("becalia_eventos") || "[]"); } catch {}
            const actividades = eventos.filter(e => e.becaId === beca.id && !e.completado);
            pendientes.textContent = `Documentos pendientes: ${actual.tareas.filter(t => t.grupo === "documentos" && t.estado !== "completado").length} · Actividades pendientes: ${actividades.length}`;
            const porcentaje = total ? Math.round(100 * listos / total) : 0;
            contador.textContent = `${listos}/${total} · ${porcentaje}%`;
            relleno.style.width = porcentaje + "%";
            barra.setAttribute("aria-valuenow", String(porcentaje));
            const pendiente = actual.tareas.find(t => t.estado === "proceso") || actual.tareas.find(t => t.estado === "pendiente");
            siguiente.textContent = pendiente ? `Siguiente paso: ${pendiente.texto} — ${guiaTarea(pendiente)}` : "¡Todo listo! Revisa la convocatoria oficial antes de enviar tu solicitud.";
            actual.tareas.forEach(t => { const control = controles.get(t.clave); if (control) { control.value = t.estado; control.closest(".preparar-tarea").dataset.estado = t.estado; } });
        }
        const referencias = organizarGuiasDocumentales(beca.id, plan.tareas.filter(t => t.grupo === "documentos").map(t => t.texto));
        const porDocumento = new Map(referencias.registros.map(r => [r.nombre, r]));
        for (const [grupo, nombre] of Object.entries(grupos)) {
            const bloque = crear("div", "preparar-plan-grupo");
            bloque.append(crear("h4", "", nombre));
            plan.tareas.filter(t => t.grupo === grupo).forEach(tarea => {
                const fila = crear("div", "preparar-tarea");
                const idControl = `tarea-${beca.id}-${tarea.clave}`;
                const label = crear("label", "", tarea.texto);
                label.htmlFor = idControl;
                const referencia = porDocumento.get(tarea.texto) || guiaDocumentalOficial(beca.id, tarea.texto);
                const guia = crear("p", "", tarea.grupo === "documentos" ? referencia.texto : guiaTarea(tarea));
                const link = crear("a", "preparar-fuente", referencia.etiqueta + " ↗");
                link.href = referencia.url;
                link.target = "_blank";
                link.rel = "noopener noreferrer";
                guia.id = idControl + "-guia";
                const selector = crear("select", "preparar-tarea-estado");
                selector.id = idControl;
                selector.setAttribute("aria-describedby", guia.id);
                estadosTarea.forEach(estado => { const opcion = crear("option", "", etiquetasTarea[estado]); opcion.value = estado; selector.append(opcion); });
                controles.set(tarea.clave, selector);
                selector.addEventListener("change", () => {
                    if (!cambiarTarea(beca.id, tarea, selector.value)) mostrarAviso("No se pudieron guardar todos los cambios. Revisa el almacenamiento del navegador.");
                    else mostrarAviso("Preparación actualizada.");
                    refrescar();
                });
                fila.append(label, guia);
                if (grupo === "documentos" && !referencia.compartida) fila.append(link);
                fila.append(selector);
                bloque.append(fila);
            });
            detalle.append(bloque);
        }
        const fuentes = crear("div", "preparar-plan-grupo");
        fuentes.append(crear("h4", "", "Referencias comunes y bases oficiales"));
        referencias.compartidas.forEach(ref => {
            const fila = crear("div", "preparar-tarea");
            const link = crear("a", "preparar-fuente", ref.etiqueta + " ↗");
            link.href = ref.url; link.target = "_blank"; link.rel = "noopener noreferrer";
            fila.append(link);
            if (ref.documentos.length) fila.append(crear("p", "", "Consultar para: " + ref.documentos.join(" · ") + "."));
            fuentes.append(fila);
        });
        detalle.append(fuentes);
        panel.append(resumen, detalle);
        refrescar();
        return panel;
    }

    /* =====================================
       NORMALIZAR REGISTROS ANTERIORES
    ===================================== */

    function obtenerPostulaciones() {

        const registros = BecaliaPreparacion.obtener();

        const normalizados = registros.map(registro => {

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

                estado: ["evaluacion", "preparando", "enviada", "resultado", "desistida"]
                    .includes(registro.estado)
                    ? registro.estado
                    : "preparando",

                fechaInicio: registro.fechaInicio || "",
                fechaEnvio: registro.fechaEnvio || "",
                fechaResultado: registro.fechaResultado || "",

                resultado: registro.resultado || "", notaResultado: registro.notaResultado || "", fechaActualizacion: registro.fechaActualizacion || ""
            };
        });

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
        }).sort((a,b) => (b.fechaActualizacion || b.fechaResultado || b.fechaEnvio || b.fechaInicio).localeCompare(a.fechaActualizacion || a.fechaResultado || a.fechaEnvio || a.fechaInicio));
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

        if (clase) {
            elemento.className = clase;
        }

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
                BecaliaStorage.getItem(
                    "becalia_guardadas"
                ) || "[]"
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

    /* =====================================
       AGREGAR UNA POSTULACIÓN
    ===================================== */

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

        mostrarAviso(
            "Postulación añadida correctamente."
        );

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
                activa: registro.estado !== "evaluacion"
            },

            {
                nombre: "Enviada",
                fecha: registro.fechaEnvio,
                activa: Boolean(registro.fechaEnvio)
            },

            {
                nombre: "Resultado",
                fecha: registro.fechaResultado,
                activa: Boolean(registro.fechaResultado)
            }
        ];

        if (registro.estado === "desistida") etapas.push({nombre: "Desistida", fecha: registro.fechaActualizacion?.slice(0,10), activa: true});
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

            circulo.setAttribute(
                "aria-hidden",
                "true"
            );

            const informacion = crear(
                "div",
                "preparar-etapa-informacion"
            );

            informacion.appendChild(
                crear(
                    "strong",
                    "",
                    etapa.nombre
                )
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

            item.append(
                circulo,
                informacion
            );

            contenedor.appendChild(item);
        });

        return contenedor;
    }

    /* =====================================
       CREAR TARJETA DE POSTULACIÓN
    ===================================== */

    function crearTarjeta(registro) {

        const beca = becasPorId.get(registro.becaId);


        const tarjeta = crear(
            "article",
            "preparar-tarjeta"
        );

        const cabecera = crear(
            "div",
            "preparar-tarjeta-cabecera"
        );

        /* =====================================
           IMAGEN AUTOMÁTICA DE CADA BECA

           Se obtiene directamente de data.js.

           MEXT: beca-mext.jpg
           Erasmus: beca-erasmus.png
           Alianza: beca-alianza.png
           Canadá: beca-canada.png
           Carolina: Beca-Fundacion.png
           Talento: Beca-talento.png
           Horizonte: Beca-Horizonte.png
           Salud: Beca-Salud.png
           Creatividad: Beca-creatividad.png
        ===================================== */

        const imagen = crear(
            "div",
            "preparar-imagen-vacia"
        );

        function mostrarImagenAlternativa() {

            imagen.replaceChildren();

            imagen.classList.add("sin-imagen");

            imagen.textContent = "✦";

            imagen.setAttribute(
                "aria-hidden",
                "true"
            );
        }

        if (beca.imagen) {

            const foto = document.createElement("img");

            foto.alt = beca.nombre;

            foto.loading = "lazy";

            foto.addEventListener(
                "error",
                mostrarImagenAlternativa,
                { once: true }
            );

            foto.src = "../assets/images/" + beca.imagen;

            imagen.appendChild(foto);

        } else {

            mostrarImagenAlternativa();
        }

        /* =====================================
           INFORMACIÓN DE LA BECA
        ===================================== */

        const informacion = crear(
            "div",
            "preparar-tarjeta-informacion"
        );

        const estadoTexto = {

            evaluacion: "En evaluación",
            desistida: "Desistida",
            preparando: "En preparación",

            enviada: "Enviada",

            resultado:

                registro.resultado === "preseleccionada" ? "Preselección" : registro.resultado === "seleccionada"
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

        cabecera.append(
            imagen,
            informacion
        );

        /* =====================================
           PROGRESO DE DOCUMENTOS
        ===================================== */

        const documentoCaja = crearPlan(beca);

        /* =====================================
           LÍNEA DE TIEMPO
        ===================================== */

        const timelineTitulo = crear(
            "h4",
            "preparar-timeline-titulo",
            "Historial de mi postulación"
        );

        const timeline =
            crearLineaTiempo(registro);

        /* =====================================
           ACCIONES DE LA TARJETA
        ===================================== */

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

        /* EN PREPARACIÓN */

        if (registro.estado === "evaluacion") { acciones.appendChild(botonAccion("preparar", "Iniciar preparación", "preparar-boton")); }
        else if (registro.estado === "desistida") { acciones.appendChild(botonAccion("preparar", "Retomar preparación", "preparar-boton")); }
        else if (registro.estado === "preparando") {

            acciones.appendChild(

                botonAccion(
                    "enviar",
                    "Marcar como enviada ✓",
                    "preparar-boton"
                )
            );

        /* ENVIADA */

        } else if (registro.estado === "enviada") {
            acciones.appendChild(botonAccion("preseleccionada", "Preselección", "preparar-boton-secundario"));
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

        /* CON RESULTADO */

        } else {

            const resultado = crear(
                "p",
                "preparar-resultado",

                registro.resultado === "seleccionada"
                    ? "¡Felicitaciones por tu resultado!"
                    : "Puedes explorar nuevas oportunidades."
            );

            acciones.appendChild(resultado);
            if (registro.notaResultado) acciones.appendChild(crear("p", "preparar-resultado", registro.notaResultado));

            acciones.appendChild(

                botonAccion(
                    "editar-resultado",
                    "Cambiar resultado",
                    "preparar-boton-secundario"
                )
            );
        }

        /* =====================================
           OPCIONES ADICIONALES
        ===================================== */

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

        if (registro.estado !== "desistida") opciones.appendChild(botonAccion("desistir", "Desistir de postulación", "preparar-opcion"));
        if (registro.estado === "preparando") opciones.appendChild(botonAccion("evaluar", "En evaluación", "preparar-opcion"));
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
       ESTADÍSTICAS
    ===================================== */

    function actualizarEstadisticas(registros) {

        $("prepTotal").textContent =
            registros.length;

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

    /* =====================================
       ACTUALIZAR FILTROS
    ===================================== */

    function actualizarFiltros() {

        filtroBotones.forEach(boton => {

            const activo =
                boton.dataset.filtro === filtroActual;

            boton.classList.toggle(
                "active",
                activo
            );

            boton.setAttribute(
                "aria-pressed",
                String(activo)
            );
        });
    }

    /* =====================================
       RENDERIZAR POSTULACIONES
    ===================================== */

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

        vacio.hidden =
            registros.length !== 0;

        sinResultados.hidden =
            registros.length === 0 ||
            filtrados.length !== 0;

        grid.hidden =
            filtrados.length === 0;

        llenarSelector();
    }

    /* =====================================
       EVENTOS DE LOS FILTROS
    ===================================== */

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

        /* ELIMINAR SEGUIMIENTO */

        if (accion === "eliminar") {

            const confirmar = window.confirm(

                "¿Eliminar el seguimiento de esta beca? " +

                "No se borrarán sus documentos guardados."
            );

            if (!confirmar) return;

            guardarPostulaciones(

                registros.filter(
                    r => r.becaId !== id
                )
            );

            mostrarAviso(
                "Seguimiento eliminado."
            );

            return;
        }

        /* MARCAR COMO ENVIADA */

        if (accion === "desistir") { if (!confirm("¿Registrar esta postulación como desistida? Se conservará el historial.")) return; registro.estado = "desistida"; }
        else if (accion === "preparar") { registro.estado = "preparando"; }
        else if (accion === "evaluar") { registro.estado = "evaluacion"; }
        else if (
            accion === "enviar" &&
            registro.estado === "preparando"
        ) {

            if (obtenerPlan(id).tareas.some(t => t.estado !== "completado") && !window.confirm("Aún tienes requisitos o documentos pendientes. ¿Confirmas que ya enviaste tu postulación?")) return;

            registro.estado = "enviada";

            registro.fechaEnvio = hoyISO();

        /* REGISTRAR RESULTADO */

        } else if (

            accion === "preseleccionada" ||
            accion === "seleccionada" ||

            accion === "no-seleccionada"

        ) {

            if (registro.estado !== "enviada") return;

            registro.estado = "resultado";

            registro.resultado = accion;

            const fecha = prompt("Fecha del resultado (AAAA-MM-DD)", hoyISO());
            if (fecha === null) return;
            if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha) || !Number.isFinite(Date.parse(fecha)) || new Date(fecha).toISOString().slice(0,10) !== fecha) { alert("Fecha no válida"); return; }
            registro.fechaResultado = fecha;
            registro.notaResultado = prompt("Nota opcional sobre el resultado", registro.notaResultado || "") || "";

        /* VOLVER A PREPARACIÓN */

        } else if (

            accion === "volver" &&

            registro.estado === "enviada"

        ) {

            registro.estado = "preparando";

            registro.fechaEnvio = "";

            registro.fechaResultado = "";

            registro.resultado = "";

        /* EDITAR RESULTADO */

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

        registro.fechaActualizacion = new Date().toISOString();
        guardarPostulaciones(registros);

        mostrarAviso(
            "Estado actualizado correctamente."
        );
    });

    /* =====================================
       ACTUALIZAR AL VOLVER DESDE DETALLE
    ===================================== */

    window.addEventListener(
        "pageshow",
        renderizar
    );

    window.addEventListener("storage", evento => {
        const claveEvento = BecaliaStorage.claveEvento(evento);
        if (claveEvento?.startsWith("becalia_documentos_") || claveEvento?.startsWith("becalia_plan_") || claveEvento === BecaliaPreparacion.clave) renderizar();
    });

    renderizar();

});


/* =========================================
   BECALIA - CALENDARIO
   Vista mensual y recordatorios
========================================= */

const BecaliaCalendario = {

    clave: "becalia_eventos",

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

    guardar(eventos) {
        try {
            BecaliaStorage.setItem(
                this.clave,
                JSON.stringify(eventos)
            );
            document.dispatchEvent(
                new CustomEvent("becalia:calendario-cambiado")
            );
            this.actualizarInicio();
            return true;
        } catch {
            return false;
        }
    },

    fechaHoy() {
        const hoy = new Date();
        return this.aISO(hoy);
    },

    aISO(fecha) {
        const anio = fecha.getFullYear();
        const mes = String(fecha.getMonth() + 1)
            .padStart(2, "0");
        const dia = String(fecha.getDate())
            .padStart(2, "0");

        return `${anio}-${mes}-${dia}`;
    },

    desdeISO(iso) {
        const [anio, mes, dia] = iso.split("-").map(Number);
        return new Date(anio, mes - 1, dia);
    },

    formatearFecha(fecha) {
        return new Intl.DateTimeFormat("es-PE", {
            day: "numeric",
            month: "short"
        }).format(this.desdeISO(fecha));
    },

    actualizarInicio() {
        const eventos = this.obtener()
            .filter(e =>
                e &&
                typeof e.fecha === "string" &&
                /^\d{4}-\d{2}-\d{2}$/.test(e.fecha) &&
                e.fecha >= this.fechaHoy() &&
                !e.completado
            )
            .sort((a, b) => a.fecha.localeCompare(b.fecha));

        const vacio = document.getElementById("fechasVacias");
        const lista = document.getElementById(
            "listaProximasFechas"
        );
        const proxima = document.getElementById("proximaFecha");

        if (vacio) vacio.hidden = eventos.length > 0;
        if (lista) lista.hidden = eventos.length === 0;

        if (proxima) {
            proxima.textContent = eventos.length
                ? this.formatearFecha(eventos[0].fecha)
                : "Sin fechas registradas";
        }

        if (!lista) return;

        lista.replaceChildren();

        eventos.slice(0, 4).forEach(evento => {
            const item = document.createElement("div");
            item.className = "fecha-item";

            const badge = document.createElement("div");
            badge.className = "fecha-badge";
            badge.textContent = this.formatearFecha(evento.fecha);

            const info = document.createElement("div");
            const titulo = document.createElement("strong");
            titulo.textContent = evento.titulo;

            info.appendChild(titulo);
            item.append(badge, info);
            lista.appendChild(item);
        });
    }
};

document.addEventListener("DOMContentLoaded", () => {

    BecaliaCalendario.actualizarInicio();

    const dias = document.getElementById("calDias");
    if (!dias) return;

    const $ = id => document.getElementById(id);

    const catalogo = [
        ...BECALIA_BECAS,
        ...BECALIA_EXPLORAR_EXTRA
    ];

    const mapaBecas = new Map(
        catalogo.map(beca => [beca.id, beca])
    );

    const hoy = BecaliaCalendario.fechaHoy();

    let fechaSeleccionada = hoy;
    let mesVisible = BecaliaCalendario.desdeISO(hoy);
    mesVisible.setDate(1);

    const dialogo = $("calDialogo");

    /* =====================================
       FECHAS DE CIERRE DEL CATÁLOGO
       Se muestran como eventos informativos.
    ===================================== */

    function guardadas() { try { return JSON.parse(BecaliaStorage.getItem("becalia_guardadas") || "[]"); } catch { return []; } }
    function fechasBecas() {
        return catalogo.filter(b => guardadas().includes(b.id)).flatMap(beca => {
            const info = BECALIA_INFORMACION[beca.id] || {};
            const fecha = BECALIA_DATOS_FILTROS[beca.id]?.fechaCierre;

            return [["Apertura", info.apertura], ["Cierre", fecha], ["Resultados", info.resultados]].filter(([,f]) => typeof f === "string" && /^\d{4}-\d{2}-\d{2}$/.test(f)).map(([etapa,fecha]) => ({ id: "beca-"+beca.id+"-"+etapa, titulo: etapa+": "+beca.nombre, fecha, tipo: "cierre", becaId: beca.id, notas: "", completado:false, automatico:true }));
        });
    }

    function eventosPersonales() {
        return BecaliaCalendario.obtener().filter(e =>
            e &&
            typeof e.id === "string" &&
            typeof e.titulo === "string" &&
            typeof e.fecha === "string" &&
            /^\d{4}-\d{2}-\d{2}$/.test(e.fecha)
        );
    }

    function todosLosEventos() {
        return [
            ...eventosPersonales(),
            ...fechasBecas()
        ].sort((a, b) =>
            a.fecha.localeCompare(b.fecha) ||
            a.titulo.localeCompare(b.titulo, "es")
        );
    }

    function crear(tag, clase, contenido) {
        const el = document.createElement(tag);
        if (clase) el.className = clase;
        if (contenido !== undefined) {
            el.textContent = contenido;
        }
        return el;
    }

    function fechaCompleta(iso) {
        return new Intl.DateTimeFormat("es-PE", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        }).format(BecaliaCalendario.desdeISO(iso));
    }

    function obtenerNombreBeca(id) {
        return mapaBecas.get(id)?.nombre || "";
    }

    function normalizarTexto(s) {
        return s.charAt(0).toUpperCase() + s.slice(1);
    }

    /* =====================================
       DIBUJAR CALENDARIO MENSUAL
    ===================================== */

    function renderizarCalendario() {
        const anio = mesVisible.getFullYear();
        const mes = mesVisible.getMonth();

        $("calMesTitulo").textContent =
            normalizarTexto(
                new Intl.DateTimeFormat("es-PE", {
                    month: "long",
                    year: "numeric"
                }).format(mesVisible)
            );

        dias.replaceChildren();

        const primerDia = new Date(anio, mes, 1);
        const cantidad = new Date(anio, mes + 1, 0).getDate();

        // Convertir domingo=0 al calendario lunes=0.
        const espacios = (primerDia.getDay() + 6) % 7;

        const eventos = todosLosEventos();
        const eventosPorFecha = new Map();

        eventos.forEach(evento => {
            if (!eventosPorFecha.has(evento.fecha)) {
                eventosPorFecha.set(evento.fecha, []);
            }
            eventosPorFecha.get(evento.fecha).push(evento);
        });

        for (let i = 0; i < espacios; i++) {
            const hueco = crear("span", "cal-dia-vacio");
            hueco.setAttribute("aria-hidden", "true");
            dias.appendChild(hueco);
        }

        for (let numero = 1; numero <= cantidad; numero++) {
            const fecha = BecaliaCalendario.aISO(
                new Date(anio, mes, numero)
            );

            const actividades = eventosPorFecha.get(fecha) || [];

            const boton = crear("button", "cal-dia");
            boton.type = "button";
            boton.dataset.fecha = fecha;

            if (fecha === hoy) {
                boton.classList.add("hoy");
            }

            if (fecha === fechaSeleccionada) {
                boton.classList.add("seleccionado");
                boton.setAttribute("aria-pressed", "true");
            } else {
                boton.setAttribute("aria-pressed", "false");
            }

            boton.setAttribute(
                "aria-label",
                fechaCompleta(fecha) +
                (actividades.length
                    ? `, ${actividades.length} eventos`
                    : ", sin eventos")
            );

            boton.appendChild(
                crear("span", "cal-numero-dia", String(numero))
            );

            const indicadores = crear(
                "span",
                "cal-indicadores"
            );

            actividades.slice(0, 3).forEach(evento => {
                const clase = evento.completado
                    ? "completado"
                    : evento.automatico
                        ? "cierre"
                        : "personal";

                indicadores.appendChild(
                    crear("i", "cal-punto " + clase)
                );
            });

            boton.appendChild(indicadores);

            boton.addEventListener("click", () => {
                fechaSeleccionada = fecha;
                renderizar();
            });

            dias.appendChild(boton);
        }
    }

    /* =====================================
       MOSTRAR ACTIVIDADES DEL DÍA
    ===================================== */

    function crearTarjetaEvento(evento) {
        const tarjeta = crear("article", "cal-evento");

        if (evento.completado) {
            tarjeta.classList.add("completado");
        }

        if (evento.automatico) {
            tarjeta.classList.add("automatico");
        }

        const cabecera = crear("div", "cal-evento-cabecera");

        const tipo = crear(
            "span",
            "cal-evento-tipo",
            evento.automatico
                ? "Fecha de beca"
                : ({
                    documento: "Documentos",
                    postulacion: "Postulación",
                    entrevista: "Entrevista",
                    personal: "Recordatorio"
                }[evento.tipo] || "Actividad")
        );

        cabecera.appendChild(tipo);

        const titulo = crear("h4", "", evento.titulo);
        tarjeta.append(cabecera, titulo);

        if (evento.becaId && obtenerNombreBeca(evento.becaId)) {
            tarjeta.appendChild(
                crear(
                    "p",
                    "cal-evento-beca",
                    obtenerNombreBeca(evento.becaId)
                )
            );
        }

        if (evento.notas) {
            tarjeta.appendChild(
                crear("p", "cal-evento-notas", evento.notas)
            );
        }

        const acciones = crear("div", "cal-evento-acciones");

        if (evento.automatico) {
            const ver = crear(
                "a",
                "cal-enlace-evento",
                "Ver oportunidad →"
            );
            ver.href = "detalle.html?beca=" +
                encodeURIComponent(evento.becaId);
            acciones.appendChild(ver);
        } else {
            const completar = crear(
                "button",
                "cal-accion",
                evento.completado ? "↺ Reabrir" : "✓ Completar"
            );

            completar.type = "button";
            completar.addEventListener("click", () => {
                modificarEvento(evento.id, {
                    completado: !evento.completado
                });
            });

            const editar = crear("button", "cal-accion", "Editar");
            editar.type = "button";
            editar.addEventListener("click", () => {
                abrirFormulario(evento);
            });

            const borrar = crear(
                "button", "cal-accion cal-accion-borrar", "Eliminar"
            );
            borrar.type = "button";
            borrar.addEventListener("click", () => {
                if (confirm("¿Eliminar este recordatorio?")) {
                    eliminarEvento(evento.id);
                }
            });

            const estado = crear("select", "cal-accion");
            estado.setAttribute("aria-label", "Estado de actividad");
            [["pendiente","Pendiente"],["proceso","En curso"],["completado","Completada"]].forEach(([v,t]) => { const o = crear("option", "", t); o.value=v; estado.append(o); });
            estado.value = evento.completado ? "completado" : evento.estado || "pendiente";
            estado.addEventListener("change", () => modificarEvento(evento.id, {estado: estado.value, completado: estado.value === "completado"}));
            const aviso = crear("button", "cal-accion", evento.recordatorio === false ? "Activar recordatorio" : "Desactivar recordatorio");
            aviso.type="button"; aviso.addEventListener("click", () => modificarEvento(evento.id, {recordatorio: evento.recordatorio === false}));
            acciones.append(estado, aviso, editar, borrar);
        }

        tarjeta.appendChild(acciones);
        return tarjeta;
    }

    function renderizarDia() {
        $("calDiaTitulo").textContent =
            normalizarTexto(fechaCompleta(fechaSeleccionada));

        const eventos = todosLosEventos().filter(
            evento => evento.fecha === fechaSeleccionada
        );

        $("calDiaSubtitulo").textContent = eventos.length
            ? eventos.length === 1
                ? "1 actividad para este día"
                : `${eventos.length} actividades para este día`
            : "Aún no tienes actividades para este día.";

        const lista = $("calEventosDia");
        lista.replaceChildren();

        if (!eventos.length) {
            const caja = crear("div", "cal-dia-sin-eventos");
            caja.append(
                crear("span", "", "✧"),
                crear("p", "", "Tu día está libre. Puedes agregar un recordatorio.")
            );
            lista.appendChild(caja);
            return;
        }

        eventos.forEach(evento => {
            lista.appendChild(crearTarjetaEvento(evento));
        });
    }

    /* =====================================
       PRÓXIMAS FECHAS
    ===================================== */

    function renderizarProximas() {
        const lista = $("calListaProximas");
        lista.replaceChildren();

        const proximos = todosLosEventos()
            .filter(e => e.fecha >= hoy && !e.completado)
            .slice(0, 5);

        if (!proximos.length) {
            lista.appendChild(
                crear("p", "cal-proximas-vacio",
                    "No tienes fechas próximas registradas.")
            );
            return;
        }

        proximos.forEach(evento => {
            const boton = crear(
                "button", "cal-proxima", ""
            );
            boton.type = "button";

            const fecha = crear(
                "span",
                "cal-proxima-fecha",
                BecaliaCalendario.formatearFecha(evento.fecha)
            );

            const texto = crear("span", "cal-proxima-texto");
            texto.append(
                crear("strong", "", evento.titulo),
                crear("small", "",
                    evento.automatico ? "Beca" : "Recordatorio")
            );

            boton.append(fecha, texto);

            boton.addEventListener("click", () => {
                fechaSeleccionada = evento.fecha;
                mesVisible = BecaliaCalendario.desdeISO(
                    evento.fecha
                );
                mesVisible.setDate(1);
                renderizar();
            });

            lista.appendChild(boton);
        });
    }

    function renderizarEstadisticas() {
        const personales = eventosPersonales();

        $("calTotal").textContent = personales.length;

        $("calProximos").textContent = personales.filter(
            e => e.fecha >= hoy && !e.completado
        ).length;

        $("calCompletados").textContent = personales.filter(
            e => e.completado
        ).length;
    }

    function renderizar() {
        renderizarCalendario();
        renderizarDia();
        renderizarProximas();
        renderizarEstadisticas();
    }

    /* =====================================
       CREAR Y EDITAR RECORDATORIOS
    ===================================== */

    function llenarBecas() {
        const select = $("calBeca");

        select.replaceChildren(new Option("Selecciona una beca guardada", ""));
        catalogo.filter(b => guardadas().includes(b.id)).forEach(beca => {
            const opcion = crear("option", "", beca.nombre);
            opcion.value = beca.id;
            select.appendChild(opcion);
        });
    }

    function abrirFormulario(evento = null) {
        llenarBecas();
        if (evento?.becaId && !guardadas().includes(evento.becaId)) $("calBeca").append(new Option(obtenerNombreBeca(evento.becaId) + " (ya no guardada)", evento.becaId));
        $("calFormulario").reset();

        $("calEditarId").value = evento?.id || "";
        $("calNombre").value = evento?.titulo || "";
        $("calFecha").value = evento?.fecha || fechaSeleccionada;
        $("calTipo").value = evento?.tipo || "documento";
        $("calBeca").value = evento?.becaId || "";
        $("calNotas").value = evento?.notas || "";

        $("calDialogoTitulo").textContent = evento
            ? "Editar actividad"
            : "Nueva actividad";

        dialogo.showModal();
        $("calNombre").focus();
    }

    $("calFormulario").addEventListener("submit", evento => {
        evento.preventDefault();

        const titulo = $("calNombre").value.trim();
        const fecha = $("calFecha").value;
        const tipo = $("calTipo").value;
        const becaId = $("calBeca").value;
        const notas = $("calNotas").value.trim();
        const editarId = $("calEditarId").value;

        if (!titulo || !fecha) return;
        if (!becaId || !guardadas().includes(becaId)) { alert("Selecciona una beca guardada. Si aún no tienes ninguna, guarda una desde Explorar."); return; }
        const cierre = BECALIA_DATOS_FILTROS[becaId]?.fechaCierre;
        if (cierre && fecha > cierre && !confirm("La actividad es posterior al cierre publicado de la beca. ¿Guardar de todos modos?")) return;

        const registros = eventosPersonales();

        if (editarId) {
            const existente = registros.find(
                item => item.id === editarId
            );
            if (!existente) return;

            Object.assign(existente, {
                titulo, fecha, tipo, becaId, notas
            });
        } else {
            registros.push({
                id: "evento-" +
                    Date.now().toString(36) +
                    "-" + Math.random().toString(36).slice(2, 8),
                titulo,
                fecha,
                tipo,
                becaId,
                notas,
                completado: false, estado: "pendiente", recordatorio: true
            });
        }

        if (!BecaliaCalendario.guardar(registros)) {
            alert("No se pudo guardar la actividad.");
            return;
        }

        fechaSeleccionada = fecha;
        mesVisible = BecaliaCalendario.desdeISO(fecha);
        mesVisible.setDate(1);

        dialogo.close();
        renderizar();
    });

    function modificarEvento(id, cambios) {
        const registros = eventosPersonales();
        const evento = registros.find(e => e.id === id);
        if (!evento) return;

        Object.assign(evento, cambios);

        if (BecaliaCalendario.guardar(registros)) {
            renderizar();
        }
    }

    function eliminarEvento(id) {
        const registros = eventosPersonales().filter(
            evento => evento.id !== id
        );

        if (BecaliaCalendario.guardar(registros)) {
            renderizar();
        }
    }

    /* =====================================
       CONTROLES GENERALES
    ===================================== */

    $("calAnterior").addEventListener("click", () => {
        mesVisible.setMonth(mesVisible.getMonth() - 1);
        renderizarCalendario();
    });

    $("calSiguiente").addEventListener("click", () => {
        mesVisible.setMonth(mesVisible.getMonth() + 1);
        renderizarCalendario();
    });

    $("calHoy").addEventListener("click", () => {
        fechaSeleccionada = hoy;
        mesVisible = BecaliaCalendario.desdeISO(hoy);
        mesVisible.setDate(1);
        renderizar();
    });

    $("calNuevaActividad").addEventListener(
        "click", () => abrirFormulario()
    );

    $("calAgregarDia").addEventListener(
        "click", () => abrirFormulario()
    );

    $("calCerrar").addEventListener(
        "click", () => dialogo.close()
    );

    $("calCancelar").addEventListener(
        "click", () => dialogo.close()
    );

    dialogo.addEventListener("click", evento => {
        if (evento.target === dialogo) {
            dialogo.close();
        }
    });

    llenarBecas();
    renderizar();
});

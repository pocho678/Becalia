
/* =========================================
   BECALIA - PÁGINA GUARDADAS
   Funciona con guardadas.js y data.js
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const catalogo = [
        ...BECALIA_BECAS,
        ...BECALIA_EXPLORAR_EXTRA
    ];

    const porId = new Map(
        catalogo.map(beca => [beca.id, beca])
    );

    const datos = BECALIA_DATOS_FILTROS;

    const $ = id => document.getElementById(id);

    const grid = $("guardadasGrid");
    const vacio = $("guardadasVacio");
    const sinResultados = $("guardadasSinResultados");
    const buscador = $("buscarGuardadas");
    const ordenar = $("ordenarGuardadas");
    const total = $("guardadasTotal");
    const subtitulo = $("guardadasSubtitulo");
    const seleccionadasTexto = $("guardadasSeleccionadas");
    const botonComparar = $("guardadasCompararBoton");
    const limpiarBusqueda = $("guardadasLimpiarBusqueda");
    const panelComparar = $("guardadasComparacion");

    if (!grid || typeof BecaliaGuardadas === "undefined") {
        return;
    }

    let seleccionadas = [];

    /* =====================================
       OBTENER FAVORITAS
    ===================================== */

    function obtenerGuardadas() {
        const ids = BecaliaGuardadas.obtener();

        return ids
            .map(id => porId.get(id))
            .filter(Boolean);
    }

    function normalizar(texto) {
        return String(texto || "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .trim();
    }

    function filtrarBecas(becas) {
        const termino = normalizar(buscador.value);

        return becas.filter(beca => {
            const contenido = normalizar([
                beca.nombre,
                beca.institucion,
                beca.pais,
                beca.nivel
            ].join(" "));

            return contenido.includes(termino);
        });
    }

    function fechaDe(beca) {
        return datos[beca.id]?.fechaCierre || null;
    }

    function ordenarBecas(becas) {
        const resultado = [...becas];

        if (ordenar.value === "nombre") {
            return resultado.sort((a, b) =>
                a.nombre.localeCompare(b.nombre, "es")
            );
        }

        if (ordenar.value === "fecha") {
            return resultado.sort((a, b) => {
                const fa = fechaDe(a);
                const fb = fechaDe(b);

                if (!fa) return 1;
                if (!fb) return -1;

                return fa.localeCompare(fb);
            });
        }

        // Orden de guardado: la más reciente primero.
        return resultado.reverse();
    }

    /* =====================================
       ELEMENTOS AUXILIARES
    ===================================== */

    function crear(tag, clase, texto) {
        const elemento = document.createElement(tag);

        if (clase) elemento.className = clase;

        if (texto !== undefined) {
            elemento.textContent = texto;
        }

        return elemento;
    }

    function crearDato(icono, texto) {
        const li = crear("li");

        const simbolo = crear("span", "", icono);
        simbolo.setAttribute("aria-hidden", "true");

        const contenido = crear("span", "", texto);

        li.append(simbolo, contenido);

        return li;
    }

    /* =====================================
       SELECCIÓN PARA COMPARAR
    ===================================== */

    function actualizarComparacion() {
        const guardadas = new Set(
            BecaliaGuardadas.obtener()
        );

        // Quitar selecciones que ya no estén guardadas.
        seleccionadas = seleccionadas.filter(
            id => guardadas.has(id)
        );

        const cantidad = seleccionadas.length;

        seleccionadasTexto.textContent =
            `${cantidad} de 3 seleccionadas`;

        botonComparar.disabled = cantidad < 2;

        panelComparar.hidden = guardadas.size === 0;

        // Solo se pueden elegir tres.
        grid.querySelectorAll(
            ".guardadas-seleccionar input"
        ).forEach(input => {

            const estaSeleccionada =
                seleccionadas.includes(input.value);

            input.checked = estaSeleccionada;

            input.disabled =
                cantidad >= 3 && !estaSeleccionada;
        });
    }

    function cambiarSeleccion(id, marcado) {

        if (marcado) {

            if (
                !seleccionadas.includes(id) &&
                seleccionadas.length < 3
            ) {
                seleccionadas.push(id);
            }

        } else {

            seleccionadas = seleccionadas.filter(
                valor => valor !== id
            );
        }

        actualizarComparacion();
    }

    /* =====================================
       TARJETAS DE OPORTUNIDADES
    ===================================== */

    /* HU-35: varias notas por cuenta y oportunidad, con migración de la nota anterior. */
    function crearNota(beca) {
        const caja = crear("details", "guardadas-nota");
        const resumen = crear("summary", "", "Mis notas personales");
        const lista = crear("div", "guardadas-notas-lista");
        const etiqueta = crear("label", "", "Nueva nota sobre " + beca.nombre);
        const campo = crear("textarea");
        campo.id = "nota-" + beca.id;
        campo.rows = 3;
        campo.maxLength = 1000;
        campo.placeholder = "Escribe tus dudas o próximos pasos…";
        etiqueta.htmlFor = campo.id;
        const clave = "becalia_notas_" + beca.id;
        const antigua = "becalia_nota_" + beca.id;
        const guardar = crear("button", "guardadas-nota-guardar", "+ Añadir nota");
        guardar.type = "button";
        const cancelar = crear("button", "guardadas-nota-secundaria", "Cancelar edición");
        cancelar.type = "button";
        cancelar.hidden = true;
        const mensaje = crear("p", "guardadas-nota-mensaje", "Contenido personal, no oficial.");
        mensaje.setAttribute("role", "status");
        let notas = [];
        let editando = null;
        const nuevoId = () => globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2);
        try {
            const valor = BecaliaStorage.getItem(clave);
            if (valor !== null) {
                const datos = JSON.parse(valor);
                if (!Array.isArray(datos)) throw new Error("Formato inválido");
                notas = datos.filter(n => n && typeof n.id === "string" && typeof n.texto === "string");
            } else {
                const previa = BecaliaStorage.getItem(antigua);
                if (previa?.trim()) {
                    notas = [{id: nuevoId(), texto: previa.trim(), creada: null}];
                    BecaliaStorage.setItem(clave, JSON.stringify(notas));
                }
            }
        } catch { mensaje.textContent = "No se pudieron cargar las notas."; }
        function persistir(siguientes) {
            try {
                if (!BecaliaStorage.usuario()) throw new Error("Sin sesión");
                BecaliaStorage.setItem(clave, JSON.stringify(siguientes));
                notas = siguientes;
                return true;
            } catch { mensaje.textContent = "No se pudo guardar el cambio. Inténtalo nuevamente."; return false; }
        }
        function limpiarEditor() {
            editando = null;
            campo.value = "";
            etiqueta.textContent = "Nueva nota sobre " + beca.nombre;
            guardar.textContent = "+ Añadir nota";
            cancelar.hidden = true;
        }
        function renderizar() {
            resumen.textContent = `Mis notas personales (${notas.length})`;
            lista.replaceChildren();
            if (!notas.length) lista.append(crear("p", "guardadas-nota-mensaje", "Aún no tienes notas."));
            notas.forEach(nota => {
                const tarjeta = crear("article", "guardadas-nota-item");
                const texto = crear("p", "guardadas-nota-texto", nota.texto);
                const pie = crear("div", "guardadas-nota-pie");
                const fecha = nota.creada ? new Date(nota.creada) : null;
                const fechaTexto = fecha && !Number.isNaN(fecha.getTime()) ? fecha.toLocaleDateString("es-PE", {day:"numeric",month:"short",year:"numeric"}) : "Nota anterior";
                const fechaLabel = crear("span", "guardadas-nota-fecha", fechaTexto + (nota.editada ? " · Editada" : ""));
                const editar = crear("button", "guardadas-nota-secundaria", "Editar");
                const eliminar = crear("button", "guardadas-nota-secundaria guardadas-nota-eliminar", "Eliminar");
                editar.type = eliminar.type = "button";
                editar.addEventListener("click", () => {
                    if (campo.value.trim() && !window.confirm("¿Descartar el texto sin guardar?")) return;
                    editando = nota.id;
                    campo.value = nota.texto;
                    etiqueta.textContent = "Editar nota sobre " + beca.nombre;
                    guardar.textContent = "Guardar cambios";
                    cancelar.hidden = false;
                    mensaje.textContent = "Editando nota.";
                    campo.focus();
                });
                eliminar.addEventListener("click", () => {
                    if (!window.confirm("¿Eliminar esta nota?")) return;
                    if (!persistir(notas.filter(n => n.id !== nota.id))) return;
                    if (editando === nota.id) limpiarEditor();
                    renderizar();
                    mensaje.textContent = "Nota eliminada.";
                    guardar.focus();
                });
                pie.append(fechaLabel, editar, eliminar);
                tarjeta.append(texto, pie);
                lista.append(tarjeta);
            });
        }
        guardar.addEventListener("click", () => {
            const texto = campo.value.trim();
            if (!texto) { mensaje.textContent = "Escribe una nota antes de guardar."; campo.focus(); return; }
            const ahora = new Date().toISOString();
            const siguientes = editando ? notas.map(n => n.id === editando ? {...n, texto, editada: ahora} : n) : [...notas, {id: nuevoId(), texto, creada: ahora}];
            if (!persistir(siguientes)) return;
            const eraEdicion = editando !== null;
            limpiarEditor();
            renderizar();
            mensaje.textContent = eraEdicion ? "Cambios guardados." : "Nota añadida.";
            campo.focus();
        });
        cancelar.addEventListener("click", () => { limpiarEditor(); mensaje.textContent = "Edición cancelada."; campo.focus(); });
        caja.append(resumen, lista, etiqueta, campo, guardar, cancelar, mensaje);
        renderizar();
        return caja;
    }

    function crearTarjeta(beca) {

        const tarjeta = crear(
            "article",
            "guardadas-tarjeta"
        );

        const imagenCaja = crear(
            "div",
            "guardadas-tarjeta-imagen"
        );

        const imagen = crear("img");

        imagen.src =
            `../assets/images/${beca.imagen}`;

        imagen.alt =
            `Ilustración de ${beca.nombre}`;

        imagen.loading = "lazy";

        // Si falta la imagen, mostrar una
        // ilustración decorativa de respaldo.
        imagen.addEventListener("error", () => {
            imagen.remove();

            imagenCaja.classList.add("sin-imagen");

            if (
                !imagenCaja.querySelector(
                    ".guardadas-imagen-decoracion"
                )
            ) {
                const decoracion = crear(
                    "span",
                    "guardadas-imagen-decoracion",
                    "✦"
                );

                decoracion.setAttribute(
                    "aria-hidden", "true"
                );

                imagenCaja.appendChild(decoracion);
            }
        });

        const etiqueta = crear(
            "span",
            "guardadas-tarjeta-estado",
            beca.pais
        );

        imagenCaja.append(imagen, etiqueta);

        const cuerpo = crear(
            "div",
            "guardadas-tarjeta-cuerpo"
        );

        const cabecera = crear(
            "div",
            "guardadas-tarjeta-cabecera"
        );

        const titulo = crear(
            "h3",
            "",
            beca.nombre
        );

        const quitar = crear(
            "button",
            "guardar-btn guardadas-quitar",
            "♥"
        );

        quitar.type = "button";

        quitar.dataset.beca = beca.id;
        quitar.dataset.nombre = beca.nombre;

        quitar.setAttribute(
            "aria-pressed", "true"
        );

        quitar.setAttribute(
            "aria-label",
            `Quitar ${beca.nombre} de guardadas`
        );

        quitar.title = "Quitar de guardadas";

        cabecera.append(titulo, quitar);

        const institucion = crear(
            "p",
            "guardadas-tarjeta-institucion",
            beca.institucion
        );

        const datosLista = crear(
            "ul",
            "guardadas-tarjeta-datos"
        );

        datosLista.append(
            crearDato("⌖", beca.pais),
            crearDato("♧", beca.nivel),
            crearDato("▣", "Consultar fechas y requisitos")
        );

        const estado = estadoConvocatoriaDemo(BECALIA_INFORMACION[beca.id]);
        const estadoTexto = crear("p", "guardadas-convocatoria", estado);
        if (estado === "Convocatoria cerrada") estadoTexto.classList.add("cerrada");

        const acciones = crear(
            "div",
            "guardadas-tarjeta-acciones"
        );

        const ver = crear(
            "a",
            "guardadas-ver",
            "Ver oportunidad →"
        );

        ver.href =
            `detalle.html?beca=${encodeURIComponent(beca.id)}`;

        acciones.appendChild(ver);

        const seleccion = crear(
            "label",
            "guardadas-seleccionar"
        );

        const checkbox = crear("input");
        checkbox.type = "checkbox";
        checkbox.value = beca.id;

        checkbox.checked =
            seleccionadas.includes(beca.id);

        const textoSeleccion = crear(
            "span",
            "",
            "Seleccionar para comparar"
        );

        checkbox.addEventListener("change", () => {
            cambiarSeleccion(
                beca.id,
                checkbox.checked
            );
        });

        seleccion.append(
            checkbox,
            textoSeleccion
        );

        cuerpo.append(
            cabecera,
            institucion,
            datosLista,
            estadoTexto,
            crearNota(beca),
            acciones,
            seleccion
        );

        tarjeta.append(
            imagenCaja,
            cuerpo
        );

        return tarjeta;
    }

    /* =====================================
       ACTUALIZAR LA PÁGINA
    ===================================== */

    function actualizarVista() {

        const guardadas = obtenerGuardadas();

        const filtradas = ordenarBecas(
            filtrarBecas(guardadas)
        );

        const cantidad = guardadas.length;

        total.textContent =
            `${cantidad} ` +
            (
                cantidad === 1
                    ? "oportunidad guardada"
                    : "oportunidades guardadas"
            );

        subtitulo.textContent = cantidad
            ? "Aquí puedes consultar y organizar tus favoritas."
            : "Tus oportunidades favoritas aparecerán aquí.";

        const sinGuardadas = cantidad === 0;
        const sinCoincidencias =
            cantidad > 0 && filtradas.length === 0;

        vacio.hidden = !sinGuardadas;
        sinResultados.hidden = !sinCoincidencias;

        grid.hidden =
            sinGuardadas || sinCoincidencias;

        grid.replaceChildren();

        filtradas.forEach(beca => {
            grid.appendChild(
                crearTarjeta(beca)
            );
        });

        actualizarComparacion();

        // Sincroniza los corazones con el
        // almacenamiento compartido.
        BecaliaGuardadas.actualizarInterfaz();
    }

    /* =====================================
       EVENTOS
    ===================================== */

    buscador.addEventListener(
        "input",
        actualizarVista
    );

    ordenar.addEventListener(
        "change",
        actualizarVista
    );

    limpiarBusqueda.addEventListener(
        "click",
        () => {
            buscador.value = "";
            actualizarVista();
            buscador.focus();
        }
    );

    // guardadas.js emite este evento al
    // guardar o quitar cualquier oportunidad.
    document.addEventListener(
        "becalia:guardadas-cambiadas",
        actualizarVista
    );

    botonComparar.addEventListener("click", () => {

        if (seleccionadas.length < 2) return;

        const url = new URL(
            "comparar.html",
            location.href
        );

        url.searchParams.set(
            "becas",
            seleccionadas.join(",")
        );

        location.href = url.href;
    });

    // Actualiza si se vuelve a esta
    // pestaña después de modificar guardadas.
    window.addEventListener(
        "pageshow",
        actualizarVista
    );

    actualizarVista();
});

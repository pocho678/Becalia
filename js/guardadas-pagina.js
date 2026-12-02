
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

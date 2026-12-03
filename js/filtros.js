
/* =========================================
BECALIA - FILTROS DE EXPLORAR
HU-02 a HU-12
========================================= */

document.addEventListener("DOMContentLoaded", () => {

/* ELEMENTOS HTML */

const formBuscar =
    document.getElementById("formBuscarExplorar");

const busqueda =
    document.getElementById("busquedaBecas");

const formFiltros =
    document.getElementById("formFiltros");

const resultadosGrid =
    document.getElementById("resultadosGrid");

const cantidadResultados =
    document.getElementById("cantidadResultados");

const chipsFiltros =
    document.getElementById("chipsFiltros");

const ordenar =
    document.getElementById("ordenarBecas");

const sinResultados =
    document.getElementById("sinResultados");

const limpiar =
    document.getElementById("limpiarFiltros");

const restablecer =
    document.getElementById("restablecerFiltros");

const verTodas =
    document.getElementById("botonVerTodas");

const filtroPlazo =
    document.getElementById("filtroPlazo");

const intervaloPersonalizado =
    document.getElementById("intervaloPersonalizado");

const fechaDesde =
    document.getElementById("fechaDesde");

const fechaHasta =
    document.getElementById("fechaHasta");

if (!formFiltros || !resultadosGrid) return;

/* PAGINACIÓN */

const paginacion =
    document.getElementById("paginacionBecas");

const paginaAnterior =
    document.getElementById("paginaAnterior");

const paginaSiguiente =
    document.getElementById("paginaSiguiente");

const indicadorPagina =
    document.getElementById("indicadorPagina");

const BECAS_POR_PAGINA = 3;

let paginaActual = 1;

/* =====================================
    CATÁLOGO
====================================== */

let catalogo = [];
try { catalogo = [
    ...BECALIA_BECAS,
    ...BECALIA_EXPLORAR_EXTRA
].map(beca => ({
    ...beca,
    ...(BECALIA_DATOS_FILTROS[beca.id] || {})
})); } catch (error) { cantidadResultados.textContent = "No se pudo cargar el catálogo. Recarga la página."; cantidadResultados.setAttribute("role", "alert"); return; }
if (!catalogo.length) { cantidadResultados.textContent = "El catálogo no está disponible. Recarga la página."; return; }

/* =====================================
    ESTADO DE LOS FILTROS
====================================== */

let filtros = {};

const normalizar = texto =>
    String(texto || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();

function hoyISO() {
    const ahora = new Date();

    const anio = ahora.getFullYear();

    const mes = String(
        ahora.getMonth() + 1
    ).padStart(2, "0");

    const dia = String(
        ahora.getDate()
    ).padStart(2, "0");

    return `${anio}-${mes}-${dia}`;
}

function sumarDias(fechaISO, dias) {
    const [anio, mes, dia] =
        fechaISO.split("-").map(Number);

    const fecha = new Date(
        anio, mes - 1, dia
    );

    fecha.setDate(fecha.getDate() + dias);

    const nuevoAnio = fecha.getFullYear();

    const nuevoMes = String(
        fecha.getMonth() + 1
    ).padStart(2, "0");

    const nuevoDia = String(
        fecha.getDate()
    ).padStart(2, "0");

    return `${nuevoAnio}-${nuevoMes}-${nuevoDia}`;
}

function formatearFecha(fechaISO) {
    if (!fechaISO) return "Fecha no registrada";

    const [anio, mes, dia] =
        fechaISO.split("-").map(Number);

    return new Intl.DateTimeFormat("es-PE", {
        day: "numeric",
        month: "short",
        year: "numeric"
    }).format(new Date(anio, mes - 1, dia));
}

/* =====================================
    LEER FORMULARIO
====================================== */

function leerFiltros() {
    const datos = new FormData(formFiltros);

    return {
        texto: busqueda.value.trim(),
        niveles: datos.getAll("nivel"),
        area: datos.get("area") || "",
        paises: datos.getAll("pais"),
        modalidades: datos.getAll("modalidad"),
        apoyos: datos.getAll("apoyo"),
        plazo: datos.get("plazo") || "",
        fechaDesde: datos.get("fechaDesde") || "",
        fechaHasta: datos.get("fechaHasta") || "",
        estado: datos.get("estado") || ""
    };
}

/* =====================================
    FILTRADO
====================================== */

function obtenerFiltradas() {

    return catalogo.filter(beca => {

        const textoCompleto = normalizar(
            `${beca.nombre} ${beca.institucion} ` +
            `${beca.pais} ${beca.nivel} ` +
            `${beca.descripcion || ""}`
        );

        const coincideTexto =
            !filtros.texto ||
            textoCompleto.includes(
                normalizar(filtros.texto)
            );

        /* NIVEL: CUALQUIERA DE LOS SELECCIONADOS */

        const coincideNivel =
            filtros.niveles.length === 0 ||
            filtros.niveles.some(nivel =>
                (beca.niveles || []).some(
                    disponible =>
                        normalizar(disponible) ===
                        normalizar(nivel)
                )
            );

        /* ÁREA: INCLUYE BECAS GENERALISTAS */

        const coincideArea =
            !filtros.area ||
            (beca.areas || []).some(area =>
                normalizar(area) ===
                    normalizar(filtros.area) ||
                normalizar(area) === "todas"
            );

        /* PAÍS: ADMITE VARIOS DESTINOS */

        const coincidePais =
            filtros.paises.length === 0 ||
            filtros.paises.some(pais =>
                (beca.destinos || []).some(
                    destino =>
                        normalizar(destino) === normalizar(pais) || (pais === "Internacional" && normalizar(destino) !== "peru")
                )
            );

        /* MODALIDAD */

        const coincideModalidad =
            filtros.modalidades.length === 0 ||
            filtros.modalidades.some(modalidad =>
                (beca.modalidades || []).some(
                    disponible =>
                        normalizar(disponible) ===
                        normalizar(modalidad)
                )
            );

        /* APOYOS: DEBE CUMPLIR TODOS
            LOS TIPOS SELECCIONADOS */

        const coincideApoyo =
            filtros.apoyos.length === 0 ||
            filtros.apoyos.every(apoyo =>
                (beca.apoyos || []).some(
                    disponible =>
                        normalizar(disponible) ===
                        normalizar(apoyo)
                )
            );

        /* ESTADO */

        const coincideEstado =
            !filtros.estado ||
            filtros.estado === beca.estado;

        /* FECHA LÍMITE */

        let coincideFecha = true;

        if (filtros.plazo) {

            const cierre = beca.fechaCierre;

            if (!cierre) {

                coincideFecha = false;

            } else if (
                filtros.plazo === "7" ||
                filtros.plazo === "30"
            ) {

                const hoy = hoyISO();

                const hasta = sumarDias(
                    hoy,
                    Number(filtros.plazo)
                );

                coincideFecha =
                    cierre >= hoy &&
                    cierre <= hasta;

            } else if (
                filtros.plazo === "personalizado"
            ) {

                coincideFecha =
                    (!filtros.fechaDesde ||
                        cierre >= filtros.fechaDesde) &&
                    (!filtros.fechaHasta ||
                        cierre <= filtros.fechaHasta);
            }
        }

        return (
            coincideTexto &&
            coincideNivel &&
            coincideArea &&
            coincidePais &&
            coincideModalidad &&
            coincideApoyo &&
            coincideEstado &&
            coincideFecha
        );
    });
}

/* =========================================
   NAVEGACIÓN ENTRE PÁGINAS
========================================= */

paginaAnterior.addEventListener("click", () => {

    if (paginaActual > 1) {
        paginaActual--;
        mostrarResultados();
    }
});

paginaSiguiente.addEventListener("click", () => {

    const totalPaginas = Math.ceil(
        obtenerFiltradas().length / BECAS_POR_PAGINA
    );

    if (paginaActual < totalPaginas) {
        paginaActual++;
        mostrarResultados();
    }
});

/* =====================================
    ORDENAMIENTO
====================================== */

function ordenarResultados(becas) {

    const resultado = [...becas];

    if (
        ordenar.value === "fecha-asc" ||
        ordenar.value === "fecha-desc"
    ) {

        const ascendente =
            ordenar.value === "fecha-asc";

        resultado.sort((a, b) => {

            /* SIN FECHA: SIEMPRE AL FINAL */

            if (!a.fechaCierre && !b.fechaCierre) {
                return 0;
            }

            if (!a.fechaCierre) return 1;
            if (!b.fechaCierre) return -1;

            return ascendente
                ? a.fechaCierre.localeCompare(b.fechaCierre)
                : b.fechaCierre.localeCompare(a.fechaCierre);
        });

    } else if (ordenar.value === "nombre-asc") {

        resultado.sort((a, b) =>
            a.nombre.localeCompare(b.nombre, "es")
        );

    } else if (ordenar.value === "nombre-desc") {

        resultado.sort((a, b) =>
            b.nombre.localeCompare(a.nombre, "es")
        );
    }

    return resultado;
}

/* =====================================
    CREAR TARJETAS
====================================== */

function crearTarjeta(beca) {

    const tarjeta =
        document.createElement("article");

    tarjeta.className = "explorar-tarjeta";

    const imagenCaja =
        document.createElement("div");

    imagenCaja.className =
        "explorar-tarjeta-imagen";

    const imagen = document.createElement("img");

    imagen.src = `../assets/images/${beca.imagen}`;

    imagen.alt = `Imagen ilustrativa de ${beca.nombre}`;
    imagen.loading = "lazy";

    imagen.addEventListener("error", () => {
        imagen.remove();
    });

    const etiqueta =
        document.createElement("span");

    etiqueta.className =
        `explorar-tarjeta-estado ${beca.estado}`;

    const nombresEstados = {
        abierta: "Abierta",
        proxima: "Próxima",
        cerrada: "Cerrada",
        "sin-confirmar": "Sin estado confirmado"
    };

    etiqueta.textContent =
        nombresEstados[beca.estado] ||
        "Sin estado confirmado";

    imagenCaja.append(imagen, etiqueta);

    /* INFORMACIÓN */

    const info = document.createElement("div");

    info.className = "explorar-tarjeta-info";

    const titulo = document.createElement("h3");
    titulo.textContent = beca.nombre;

    const institucion =
        document.createElement("p");

    institucion.className =
        "explorar-tarjeta-institucion";

    institucion.textContent = beca.institucion;

    const lista = document.createElement("ul");

    lista.className = "explorar-tarjeta-datos";

    const datos = [
        `⌖ ${(beca.destinos || [beca.pais]).join(", ")}`,
        `♧ ${(beca.niveles || [beca.nivel]).join(" / ")}`,
        `Modalidad: ${(beca.modalidades || []).join(", ") || "No especificada"}`,
        `Apoyos publicados (según condiciones): ${(beca.apoyos || []).join(", ") || "Consultar convocatoria"}`,
        beca.fechaCierre
            ? `▣ Fecha publicada: ${formatearFecha(beca.fechaCierre)}`
            : "▣ Fecha no registrada"
    ];

    datos.forEach(texto => {

        const elemento = document.createElement("li");
        elemento.textContent = texto;

        lista.appendChild(elemento);
    });

    /* ACCIONES */

    const acciones = document.createElement("div");

    acciones.className =
        "explorar-tarjeta-acciones";

    const enlace = document.createElement("a");

    enlace.className = "explorar-ver";
    enlace.textContent = "Ver oportunidad";

    enlace.href =
        `detalle.html?beca=${encodeURIComponent(beca.id)}`;

    const guardar = document.createElement("button");

    guardar.type = "button";
    guardar.className = "guardar-btn";

    guardar.dataset.beca = beca.id;
    guardar.dataset.nombre = beca.nombre;

    guardar.textContent = "♡";

    guardar.setAttribute("aria-pressed", "false");

    guardar.setAttribute(
        "aria-label",
        `Guardar ${beca.nombre}`
    );

    acciones.append(enlace, guardar);

    info.append(
        titulo,
        institucion,
        lista,
        acciones
    );

    tarjeta.append(imagenCaja, info);

    return tarjeta;
}

/* =====================================
    CHIPS DE FILTROS ACTIVOS
====================================== */

function mostrarChips() {

    chipsFiltros.replaceChildren();

    const activos = [];

    if (filtros.texto) {
        activos.push({
            texto: `Buscar: ${filtros.texto}`,
            tipo: "texto"
        });
    }

    filtros.niveles.forEach(nivel => {
        activos.push({
            texto: nivel,
            tipo: "nivel",
            valor: nivel
        });
    });

    if (filtros.area) {
        activos.push({
            texto: filtros.area,
            tipo: "area"
        });
    }

    filtros.paises.forEach(pais => {
        activos.push({
            texto: pais,
            tipo: "pais",
            valor: pais
        });
    });

    filtros.modalidades.forEach(modalidad => {
        activos.push({
            texto: modalidad,
            tipo: "modalidad",
            valor: modalidad
        });
    });

    filtros.apoyos.forEach(apoyo => {
        activos.push({
            texto: apoyo,
            tipo: "apoyo",
            valor: apoyo
        });
    });

    if (filtros.plazo) {
        activos.push({
            texto:
                filtros.plazo === "personalizado"
                    ? "Intervalo personalizado"
                    : `Próximos ${filtros.plazo} días`,
            tipo: "plazo"
        });
    }

    if (filtros.estado) {
        const nombres = {
            abierta: "Abierta",
            proxima: "Próxima",
            cerrada: "Cerrada",
            "sin-confirmar": "Sin confirmar"
        };

        activos.push({
            texto: nombres[filtros.estado],
            tipo: "estado"
        });
    }

    activos.forEach(chip => {

        const boton = document.createElement("button");

        boton.type = "button";
        boton.className = "explorar-chip";

        boton.textContent = `${chip.texto} ×`;

        boton.setAttribute(
            "aria-label",
            `Quitar filtro ${chip.texto}`
        );

        boton.addEventListener("click", () => {

            quitarFiltro(chip);
            aplicarFiltros();
        });

        chipsFiltros.appendChild(boton);
    });

    limpiar.hidden = activos.length === 0;
}

/* =====================================
    QUITAR UN FILTRO
====================================== */

function quitarFiltro(chip) {

    if (chip.tipo === "texto") {

        busqueda.value = "";

    } else if (
        chip.tipo === "area" ||
        chip.tipo === "plazo"
    ) {

        const selector = chip.tipo === "area"
            ? document.getElementById("filtroArea")
            : filtroPlazo;

        selector.value = "";

        if (chip.tipo === "plazo") {
            fechaDesde.value = "";
            fechaHasta.value = "";
            actualizarIntervalo();
        }

    } else {

        const nombre = chip.tipo;

        formFiltros.querySelectorAll(
            `input[name="${nombre}"]`
        ).forEach(input => {

            if (
                !chip.valor ||
                input.value === chip.valor
            ) {
                input.checked = false;
            }
        });
    }
}

/* =====================================
    MOSTRAR RESULTADOS
====================================== */


function mostrarResultados() {

    const becas = ordenarResultados(
        obtenerFiltradas()
    );

    const totalPaginas = Math.ceil(
        becas.length / BECAS_POR_PAGINA
    );

    // Evitar páginas fuera del rango
    paginaActual = Math.max(
        1,
        Math.min(paginaActual, totalPaginas || 1)
    );

    // Calcular qué becas corresponden
    // a la página seleccionada
    const inicio = (
        paginaActual - 1
    ) * BECAS_POR_PAGINA;

    const becasPagina = becas.slice(
        inicio,
        inicio + BECAS_POR_PAGINA
    );

    resultadosGrid.replaceChildren();

    becasPagina.forEach(beca => {

        resultadosGrid.appendChild(
            crearTarjeta(beca)
        );
    });

    cantidadResultados.textContent =
        `${becas.length} ` +
        (
            becas.length === 1
                ? "oportunidad encontrada"
                : "oportunidades encontradas"
        );

    const vacio = becas.length === 0;

    resultadosGrid.hidden = vacio;
    sinResultados.hidden = !vacio;

    // Mostrar la paginación solo
    // cuando existe más de una página
    paginacion.hidden = totalPaginas <= 1;

    indicadorPagina.textContent =
        `Página ${paginaActual} de ${totalPaginas}`;

    paginaAnterior.disabled =
        paginaActual === 1;

    paginaSiguiente.disabled =
        paginaActual >= totalPaginas;

    if (filtros.plazo) cantidadResultados.textContent += ` · ${catalogo.filter(b => !b.fechaCierre).length} oportunidades del catálogo sin fecha confirmada (excluidas del filtro).`;
    formFiltros.querySelectorAll('input[name="nivel"]').forEach(input => { let count = input.parentElement.querySelector(".nivel-cantidad"); if (!count) { count = document.createElement("span"); count.className = "nivel-cantidad"; input.parentElement.append(count); } count.textContent = ` (${becas.filter(b => (b.niveles || []).includes(input.value)).length})`; });
    mostrarChips();

    // Mantener los corazones sincronizados
    if (typeof BecaliaGuardadas !== "undefined") {
        BecaliaGuardadas.actualizarInterfaz();
    }
}


/* =====================================
    FECHAS PERSONALIZADAS
====================================== */

function actualizarIntervalo() {

    const personalizado =
        filtroPlazo.value === "personalizado";

    intervaloPersonalizado.hidden = !personalizado;

    fechaDesde.disabled = !personalizado;
    fechaHasta.disabled = !personalizado;
}

/* =====================================
    APLICAR Y LIMPIAR
====================================== */


function aplicarFiltros() {

    paginaActual = 1;

    const nuevos = leerFiltros();
    if (nuevos.plazo === "personalizado" && nuevos.fechaDesde && nuevos.fechaHasta && nuevos.fechaDesde > nuevos.fechaHasta) { fechaHasta.setCustomValidity("La fecha final debe ser igual o posterior a la inicial."); fechaHasta.reportValidity(); return; }
    fechaHasta.setCustomValidity("");
    filtros = nuevos;
    mostrarResultados();
}


function limpiarTodo() {

    formFiltros.reset();

    busqueda.value = "";

    ordenar.value = "fecha-asc";

    actualizarIntervalo();
    aplicarFiltros();
}

/* =====================================
    EVENTOS
====================================== */

formFiltros.addEventListener("submit", evento => {
    evento.preventDefault();
    aplicarFiltros();
});

formBuscar.addEventListener("submit", evento => {
    evento.preventDefault();
    aplicarFiltros();
});

busqueda.addEventListener("input", aplicarFiltros);

ordenar.addEventListener(
    "change",
    mostrarResultados
);

[fechaDesde, fechaHasta].forEach(c => c.addEventListener("input", () => fechaHasta.setCustomValidity("")));
filtroPlazo.addEventListener("change", () => {
    fechaHasta.setCustomValidity("");
    actualizarIntervalo();
});

limpiar.addEventListener("click", limpiarTodo);

restablecer.addEventListener("click", limpiarTodo);

verTodas.addEventListener("click", limpiarTodo);

/* =====================================
    BÚSQUEDA DESDE INICIO
====================================== */

const parametros = new URLSearchParams(
    window.location.search
);

const textoInicial = parametros.get("q");

if (textoInicial) {
    busqueda.value = textoInicial;
}

actualizarIntervalo();
aplicarFiltros();

});

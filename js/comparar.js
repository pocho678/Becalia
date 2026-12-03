
/* =========================================
   BECALIA - COMPARAR OPORTUNIDADES
   Comparación dinámica de hasta 3 becas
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

    const selectores = [
        document.getElementById("compararBeca1"),
        document.getElementById("compararBeca2"),
        document.getElementById("compararBeca3")
    ];

    const tabla = document.getElementById("compararTabla");
    const vacio = document.getElementById("compararVacio");
    const contador = document.getElementById("compararContador");
    const mensaje = document.getElementById("compararMensaje");
    const limpiar = document.getElementById("compararLimpiar");

    if (!tabla || selectores.some(s => !s)) return;

    const CLAVE = "becalia_comparacion";

    /* Fechas de trabajo utilizadas en las
       fichas de Detalle de oportunidad. */

    const fechas = Object.fromEntries(Object.entries(BECALIA_INFORMACION).map(([id, info]) => [id, info.cierre]));

    const duraciones = Object.fromEntries(Object.entries(BECALIA_INFORMACION).map(([id, info]) => [id, info.duracion]));

    let seleccion = [
        "talento-peru",
        "mext",
        "erasmus"
    ];

    /* =====================================
       RECUPERAR SELECCIÓN
    ===================================== */

    try {
        const guardado = JSON.parse(
            BecaliaStorage.getItem(CLAVE) || "null"
        );

        if (Array.isArray(guardado)) {
            seleccion = [
                ...new Set(
                    guardado.filter(id => porId.has(id))
                )
            ].slice(0, 3);
        }
    } catch (error) {
        // Se conserva la selección inicial.
    }

    /* Parámetro opcional para enlaces futuros:
       comparar.html?becas=mext,erasmus,canada */

    const parametro = new URLSearchParams(
        window.location.search
    ).get("becas");

    if (parametro !== null) {
        seleccion = [
            ...new Set(
                parametro.split(",").filter(
                    id => porId.has(id)
                )
            )
        ].slice(0, 3);
    }

    /* =====================================
       FUNCIONES AUXILIARES
    ===================================== */

    function detalles(id) {
        return {
            ...porId.get(id),
            ...(datos[id] || {})
        };
    }

    function fechaBonita(iso) {
        if (!iso) return "No especificada";

        const [anio, mes, dia] =
            iso.split("-").map(Number);

        return new Intl.DateTimeFormat("es-PE", {
            day: "numeric",
            month: "short",
            year: "numeric"
        }).format(
            new Date(anio, mes - 1, dia)
        );
    }

    function textoLista(valor) {
        if (Array.isArray(valor)) {
            return valor.join(", ");
        }

        return valor || "—";
    }

    function crearElemento(
        etiqueta,
        clase,
        texto
    ) {
        const elemento =
            document.createElement(etiqueta);

        if (clase) elemento.className = clase;

        if (texto !== undefined) {
            elemento.textContent = texto;
        }

        return elemento;
    }

    function guardarSeleccion() {
        try {
            BecaliaStorage.setItem(
                CLAVE,
                JSON.stringify(seleccion)
            );
        } catch (error) {
            // La comparación continúa funcionando.
        }
    }

    /* =====================================
       ACTUALIZAR SELECTORES
    ===================================== */

    function actualizarSelectores() {

        selectores.forEach((selector, indice) => {

            const actual = seleccion[indice] || "";

            selector.replaceChildren();

            const vacia = document.createElement(
                "option"
            );

            vacia.value = "";
            vacia.textContent = "Seleccionar beca";

            selector.appendChild(vacia);

            catalogo.forEach(beca => {

                // Evitar seleccionar la misma beca
                // en dos espacios diferentes.

                if (
                    seleccion.includes(beca.id) &&
                    beca.id !== actual
                ) {
                    return;
                }

                const opcion =
                    document.createElement("option");

                opcion.value = beca.id;
                opcion.textContent = beca.nombre;

                selector.appendChild(opcion);
            });

            selector.value = actual;
        });
    }

    /* =====================================
       CREAR CELDAS
    ===================================== */

    function celda(clase, contenido) {
        const elemento = crearElemento(
            "div",
            "comparar-tabla-celda " + clase,
            contenido
        );

        tabla.appendChild(elemento);

        return elemento;
    }

    function categoria(titulo) {
        tabla.appendChild(
            crearElemento(
                "div",
                "comparar-fila-categoria",
                titulo
            )
        );
    }

    function fila(titulo, valores, opciones = {}) {

        const datosTexto = valores.map(
            valor => String(valor ?? "—")
        );

        const diferentes =
            new Set(datosTexto).size > 1;

        celda("etiqueta", titulo);

        valores.forEach((valor, indice) => {

            const tipo = opciones.booleano;

            if (tipo) {

                const incluido = Boolean(valor);

                const clase = incluido
                    ? "valor destacada"
                    : "valor no-incluido";

                const caja = celda(clase, "");

                const etiqueta = crearElemento(
                    "span",
                    incluido
                        ? "comparar-si"
                        : "comparar-no",
                    incluido ? "✓ Incluido" : "— No incluido"
                );

                caja.appendChild(etiqueta);

                return;
            }

            const clase = diferentes
                ? "valor diferente"
                : "valor";

            celda(clase, datosTexto[indice]);
        });
    }

    /* =====================================
       ENCABEZADO DE CADA BECA
    ===================================== */

    function encabezado(beca) {

        const caja = celda(
            "comparar-beca-cabecera",
            ""
        );

        const titulo = crearElemento(
            "h3",
            "",
            beca.nombre
        );

        const institucion = crearElemento(
            "p",
            "",
            beca.institucion
        );

        const acciones = crearElemento(
            "div",
            "comparar-acciones"
        );

        const ver = crearElemento(
            "a",
            "comparar-ver",
            "Ver oportunidad"
        );

        ver.href =
            `detalle.html?beca=${encodeURIComponent(beca.id)}`;

        const quitar = crearElemento(
            "button",
            "comparar-quitar",
            "Quitar"
        );

        quitar.type = "button";
        quitar.setAttribute(
            "aria-label",
            `Quitar ${beca.nombre} de la comparación`
        );

        quitar.addEventListener("click", () => {
            seleccion = seleccion.filter(
                id => id !== beca.id
            );

            actualizar();
        });

        acciones.append(ver, quitar);

        caja.append(
            titulo,
            institucion,
            acciones
        );
    }

    /* =====================================
       MOSTRAR COMPARACIÓN
    ===================================== */

    function mostrarComparacion() {

        tabla.replaceChildren();

        const becas = seleccion.map(detalles);

        contador.textContent =
            `${becas.length} de 3`;

        if (becas.length === 0) {

            tabla.hidden = true;
            vacio.hidden = false;

            mensaje.textContent =
                "Selecciona una beca para comenzar.";

            return;
        }

        tabla.hidden = false;
        vacio.hidden = true;

        mensaje.textContent =
            becas.length === 1
                ? "Añade otra beca para identificar sus diferencias."
                : `Estás comparando ${becas.length} oportunidades.`;

        tabla.style.setProperty(
            "--cantidad-becas",
            String(becas.length)
        );

        // Primera fila: nombres y enlaces.
        celda(
            "comparar-cabecera-criterio",
            "Criterios"
        );

        becas.forEach(encabezado);

        /* INFORMACIÓN ACADÉMICA */

        categoria("01 · Información académica");

        fila(
            "Destino",
            becas.map(b => textoLista(b.destinos || [b.pais]))
        );

        fila(
            "Nivel académico",
            becas.map(b => textoLista(
                b.niveles || [b.nivel]
            ))
        );

        fila(
            "Modalidad",
            becas.map(b => textoLista(
                b.modalidades
            ))
        );

        fila(
            "Área de estudio",
            becas.map(b => {
                const areas = b.areas || [];

                return areas.includes("Todas")
                    ? "Varias áreas"
                    : textoLista(areas);
            })
        );

        fila(
            "Duración",
            becas.map(
                b => duraciones[b.id] || "—"
            )
        );

        categoria("Requisitos y documentación");
        fila("Requisitos académicos", becas.map(b => textoLista(BECALIA_INFORMACION[b.id]?.requisitos)));
        fila("Condiciones adicionales", becas.map(b => textoLista(BECALIA_INFORMACION[b.id]?.adicionales)));
        fila("Documentos", becas.map(b => textoLista(BECALIA_INFORMACION[b.id]?.documentos)));
        /* BENEFICIOS */

        categoria("02 · Beneficios económicos");

        const conceptos = ["Matrícula", "Alojamiento", "Manutención", "Pasajes", "Seguro médico"];
        conceptos.forEach(concepto => {
            celda("etiqueta", concepto);
            becas.forEach(b => {
                const apoyo = BECALIA_COBERTURA[b.id].conceptos[concepto];
                const caja = celda("valor cobertura-celda", "");
                caja.appendChild(crearElemento("span", "cobertura-estado " + apoyo.clase, apoyo.estado));
                caja.appendChild(crearElemento("p", "cobertura-explicacion", apoyo.detalle));
            });
        });
        fila("Cobertura y condiciones", becas.map(b => BECALIA_INFORMACION[b.id].destacado));
        fila("Gastos que debes prever", becas.map(b => BECALIA_COBERTURA[b.id].gastos));
        celda("etiqueta", "Fuente de cobertura");
        becas.forEach(b => {
            const caja = celda("valor", "");
            const enlace = crearElemento("a", "cobertura-fuente", "Consultar información oficial ↗");
            enlace.href = BECALIA_COBERTURA[b.id].fuente;
            enlace.target = "_blank"; enlace.rel = "noopener noreferrer";
            caja.appendChild(enlace);
        });
        /* FECHAS */

        categoria("03 · Postulación");

        fila(
            "Fecha de cierre",
            becas.map(
                b => fechaBonita(fechas[b.id])
            )
        );

        fila("Apertura", becas.map(b => fechaBonita(BECALIA_INFORMACION[b.id]?.apertura)));
        fila("Resultados", becas.map(b => fechaBonita(BECALIA_INFORMACION[b.id]?.resultados)));
        fila("Admisión", becas.map(b => "Consultar institución receptora"));
        fila(
            "Institución",
            becas.map(b => b.institucion)
        );
    }

    /* =====================================
       ACTUALIZACIÓN GENERAL
    ===================================== */

    function actualizar() {

        guardarSeleccion();
        actualizarSelectores();
        mostrarComparacion();
    }

    /* =====================================
       EVENTOS
    ===================================== */

    selectores.forEach((selector, indice) => {

        selector.addEventListener("change", () => {

            const id = selector.value;
            const anterior = seleccion[indice];

            if (!id) {
                if (anterior) {
                    seleccion = seleccion.filter(
                        valor => valor !== anterior
                    );
                }
            } else if (
                !seleccion.includes(id) ||
                anterior === id
            ) {
                if (anterior) {
                    seleccion[indice] = id;
                } else {
                    seleccion.push(id);
                }
            }

            seleccion = [
                ...new Set(seleccion)
            ].slice(0, 3);

            actualizar();
        });
    });

    limpiar.addEventListener("click", () => {
        seleccion = [];
        actualizar();
    });

    actualizar();
});

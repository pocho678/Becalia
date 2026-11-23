
/*
* BECALIA - FUNCIONES GENERALES
* Menú responsive, buscador y configuración.
*/

document.addEventListener("DOMContentLoaded", () => {

/* ==============================
    1. MENÚ LATERAL
============================== */

const sidebar = document.getElementById("sidebar");
const menuToggle = document.getElementById("menuToggle");

function cerrarMenu() {

    if (!sidebar || !menuToggle) return;

    sidebar.classList.remove("open");

    menuToggle.setAttribute(
        "aria-expanded",
        "false"
    );

    menuToggle.setAttribute(
        "aria-label",
        "Abrir menú"
    );
}

if (sidebar && menuToggle) {

    menuToggle.addEventListener("click", () => {

        const abierto = sidebar.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(abierto)
        );

        menuToggle.setAttribute(
            "aria-label",
            abierto ? "Cerrar menú" : "Abrir menú"
        );
    });

    document.addEventListener("click", (evento) => {

        if (
            sidebar.classList.contains("open") &&
            !sidebar.contains(evento.target) &&
            !menuToggle.contains(evento.target)
        ) {
            cerrarMenu();
        }
    });
}

/* ==============================
    2. CONFIGURACIÓN INFERIOR
============================== */

const btnConfiguracion =
    document.getElementById("btnConfiguracion");

const opcionesCuenta =
    document.getElementById("opcionesCuenta");

function cerrarConfiguracion() {

    if (!btnConfiguracion || !opcionesCuenta) {
        return;
    }

    opcionesCuenta.hidden = true;

    btnConfiguracion.setAttribute(
        "aria-expanded",
        "false"
    );
}

if (btnConfiguracion && opcionesCuenta) {

    btnConfiguracion.addEventListener("click", () => {

        const abrir = opcionesCuenta.hidden;

        opcionesCuenta.hidden = !abrir;

        btnConfiguracion.setAttribute(
            "aria-expanded",
            String(abrir)
        );
    });
}

/* ==============================
    3. TECLA ESCAPE
============================== */

document.addEventListener("keydown", (evento) => {

    if (evento.key === "Escape") {

        cerrarConfiguracion();
        cerrarMenu();
    }
});

/* ==============================
    4. BUSCADOR
============================== */

const buscarForm = document.getElementById("buscarForm");
const buscarInput = document.getElementById("buscarInput");

if (buscarForm && buscarInput) {

    buscarForm.addEventListener("submit", (evento) => {

        evento.preventDefault();

        const texto = buscarInput.value.trim();

        const destino = new URL(
            "pages/explorar.html",
            window.location.href
        );

        if (texto) {
            destino.searchParams.set("q", texto);
        }

        window.location.href = destino.href;
    });
}

/* ==============================
    5. AUTENTICACIÓN
============================== */

// Los botones "Iniciar sesión" y
// "Crear cuenta" se conectarán cuando
// implementemos las pantallas respectivas.

});

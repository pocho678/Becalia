
/*
* BECALIA - FUNCIONES GENERALES
* Menú responsive, buscador, configuración
* y autenticación demostrativa.
*/

document.addEventListener("DOMContentLoaded", () => {

/* ==============================
    0. VERIFICAR SESIÓN
============================== */

const rutaActual = window.location.pathname;

const dentroPages = rutaActual.includes("/pages/");

const rutaCuenta = dentroPages
    ? "cuenta.html"
    : "pages/cuenta.html";

const rutaExplorar = dentroPages
    ? "explorar.html"
    : "pages/explorar.html";

let usuario = null;

try {
    usuario = JSON.parse(
        sessionStorage.getItem("becalia_sesion")
    );
} catch {
    usuario = null;
}

// Si no existe una sesión, ir al login

if (!usuario) {

    window.location.replace(rutaCuenta);

    return;
}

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
            rutaExplorar,
            window.location.href
        );

        if (texto) {
            destino.searchParams.set("q", texto);
        }

        window.location.href = destino.href;
    });
}

/* ==============================
    5. MOSTRAR USUARIO ACTIVO
============================== */

const saludo = document.querySelector(".saludo");
if (saludo) saludo.textContent = `Hola, ${usuario.nombre}`;

document.querySelectorAll(
    "#nombreUsuario, .nombre-usuario, [data-usuario-nombre]"
).forEach(elemento => {

    elemento.textContent = usuario.nombre;

});

document.querySelectorAll(
    "#correoUsuario, [data-usuario-correo]"
).forEach(elemento => {

    elemento.textContent = usuario.correo;

});

/* ==============================
    6. OPCIONES DE CUENTA
============================== */

if (opcionesCuenta) {

    opcionesCuenta.innerHTML = `
        <div class="cuenta-info">
            <strong id="nombreConfiguracion"></strong>
            <small>Sesión activa</small>
        </div>

        <button type="button" id="btnCerrarSesion"
                class="opcion-cuenta">
            Cerrar sesión
        </button>
    `;
}

const nombreConfiguracion = document.getElementById("nombreConfiguracion");
if (nombreConfiguracion) nombreConfiguracion.textContent = usuario.nombre;

/* ==============================
    7. CERRAR SESIÓN
============================== */

const btnCerrarSesion =
    document.getElementById("btnCerrarSesion");

if (btnCerrarSesion) {

    btnCerrarSesion.addEventListener("click", () => {

        sessionStorage.removeItem("becalia_sesion");

        window.location.replace(rutaCuenta);

    });
}

/* ==============================
    8. COMPROBAR SESIÓN AL REGRESAR
============================== */

window.addEventListener("pageshow", () => {

    if (!BecaliaStorage.usuario()) {

        window.location.replace(rutaCuenta);

    } else if (BecaliaStorage.usuario().correo !== usuario.correo) {
        window.location.reload();
    }
});

});

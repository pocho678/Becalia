
/* =========================================
   BECALIA - AUTENTICACIÓN DEMOSTRATIVA
========================================= */

const BecaliaAuth = {

    claveSesion: "becalia_sesion",

    usuarioDemo: {
        nombre: "Estudiante Becalia",
        correo: "estudiante@becalia.com",
        clave: "Becalia123"
    },

    /* INICIAR SESIÓN */

    iniciarSesion(correo, clave) {

        if (
            correo.trim().toLowerCase() ===
                this.usuarioDemo.correo &&
            clave === this.usuarioDemo.clave
        ) {

            const usuario = {
                nombre: this.usuarioDemo.nombre,
                correo: this.usuarioDemo.correo
            };

            sessionStorage.setItem(
                this.claveSesion,
                JSON.stringify(usuario)
            );

            return true;
        }

        return false;
    },

    /* OBTENER USUARIO */

    obtenerUsuario() {

        try {

            return JSON.parse(
                sessionStorage.getItem(
                    this.claveSesion
                ) || "null"
            );

        } catch {

            return null;
        }
    },

    /* VERIFICAR SESIÓN */

    sesionActiva() {

        return this.obtenerUsuario() !== null;
    },

    /* CERRAR SESIÓN */

    cerrarSesion() {

        sessionStorage.removeItem(
            this.claveSesion
        );
    }
};


/* =========================================
   CONTROL DEL INICIO DE SESIÓN
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const formulario =
        document.getElementById("formLogin");

    const correo =
        document.getElementById("loginCorreo");

    const clave =
        document.getElementById("loginClave");

    const mensaje =
        document.getElementById("cuentaMensaje");

    const botonDemo =
        document.getElementById("btnDemo");

    if (!formulario) return;

    /* SI YA INICIÓ SESIÓN */

    if (BecaliaAuth.sesionActiva()) {

        window.location.replace("../index.html");

        return;
    }

    /* VALIDAR CREDENCIALES */

    formulario.addEventListener("submit", evento => {

        evento.preventDefault();

        const acceso = BecaliaAuth.iniciarSesion(
            correo.value,
            clave.value
        );

        if (acceso) {

            mensaje.textContent =
                "¡Bienvenido a Becalia!";

            mensaje.style.color = "#26865F";

            window.location.replace("../index.html");

        } else {

            mensaje.textContent =
                "El correo o la contraseña son incorrectos.";

            mensaje.style.color = "#E93D6C";
        }
    });

    /* AUTOCOMPLETAR CUENTA DEMOSTRATIVA */

    if (botonDemo) {

        botonDemo.addEventListener("click", () => {

            correo.value =
                BecaliaAuth.usuarioDemo.correo;

            clave.value =
                BecaliaAuth.usuarioDemo.clave;

            mensaje.textContent =
                "Cuenta de demostración lista para ingresar.";

            mensaje.style.color = "#5979CB";
        });
    }

});

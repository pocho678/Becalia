
/* =========================================
   BECALIA - AUTENTICACIÓN
   Supabase Auth
   Iniciar sesión, crear cuenta y salir
========================================= */

document.addEventListener("DOMContentLoaded", async () => {

    const supabase = window.BecaliaSupabase;

    const $ = (id) => document.getElementById(id);

    const formLogin = $("formLogin");
    const formRegistro = $("formRegistro");
    const formRecuperar = $("formRecuperar");
    const formNuevaClave = $("formNuevaClave");

    const tabLogin = $("tabLogin");
    const tabRegistro = $("tabRegistro");

    const cuentaActiva = $("cuentaActiva");
    const cuentaTabs = document.querySelector(".cuenta-tabs");

    const titulo = $("cuentaTitulo");
    const descripcion = $("cuentaDescripcion");
    const mensaje = $("cuentaMensaje");

    const esPaginaCuenta = Boolean(formLogin);

    /* =====================================
       NAVEGACIÓN A CUENTAS
    ===================================== */

    function rutaCuenta(modo) {
        const estaEnPages = window.location.pathname
            .split("/")
            .includes("pages");

        const base = estaEnPages
            ? "cuenta.html"
            : "pages/cuenta.html";

        return base + "?modo=" + modo;
    }

    document.querySelectorAll(".btn-iniciar-sesion")
        .forEach(boton => {
            boton.addEventListener("click", () => {
                window.location.href = rutaCuenta("login");
            });
        });

    document.querySelectorAll(".btn-crear-cuenta")
        .forEach(boton => {
            boton.addEventListener("click", () => {
                window.location.href = rutaCuenta("registro");
            });
        });

    /* =====================================
       MOSTRAR MENSAJES
    ===================================== */

    function mostrarMensaje(texto, tipo = "") {
        if (!mensaje) return;

        mensaje.textContent = texto;
        mensaje.className = "cuenta-mensaje";

        if (tipo) {
            mensaje.classList.add(tipo);
        }
    }

    /* =====================================
       CAMBIAR FORMULARIOS
    ===================================== */

    function mostrarFormulario(tipo) {
        if (!esPaginaCuenta) return;

        formLogin.hidden = tipo !== "login";
        formRegistro.hidden = tipo !== "registro";
        formRecuperar.hidden = tipo !== "recuperar";
        formNuevaClave.hidden = tipo !== "nueva";

        cuentaActiva.hidden = true;

        if (cuentaTabs) {
            cuentaTabs.hidden =
                tipo === "recuperar" || tipo === "nueva";
        }

        tabLogin.classList.toggle(
            "active",
            tipo === "login"
        );

        tabRegistro.classList.toggle(
            "active",
            tipo === "registro"
        );

        tabLogin.setAttribute(
            "aria-pressed",
            String(tipo === "login")
        );

        tabRegistro.setAttribute(
            "aria-pressed",
            String(tipo === "registro")
        );

        const titulos = {
            login: "¡Qué bueno verte de nuevo!",
            registro: "¡Bienvenido a Becalia!",
            recuperar: "Recupera tu contraseña",
            nueva: "Crea una nueva contraseña"
        };

        const descripciones = {
            login: "Ingresa tus datos para continuar.",
            registro: "Crea tu cuenta y descubre nuevas oportunidades.",
            recuperar: "Te enviaremos un enlace de recuperación.",
            nueva: "Escribe tu nueva contraseña."
        };

        titulo.textContent = titulos[tipo];
        descripcion.textContent = descripciones[tipo];

        mostrarMensaje("");
    }

    /* =====================================
       EVENTOS DE PESTAÑAS
    ===================================== */

    if (esPaginaCuenta) {

        tabLogin.addEventListener("click", () => {
            mostrarFormulario("login");
        });

        tabRegistro.addEventListener("click", () => {
            mostrarFormulario("registro");
        });

        $("irRecuperar").addEventListener("click", () => {
            mostrarFormulario("recuperar");
        });

        $("volverLogin").addEventListener("click", () => {
            mostrarFormulario("login");
        });

        const parametros = new URLSearchParams(
            window.location.search
        );

        const modo = parametros.get("modo");

        mostrarFormulario(
            modo === "registro" ? "registro" : "login"
        );
    }

    /* =====================================
       COMPROBAR SUPABASE
    ===================================== */

    if (!supabase) {
        console.error(
            "Becalia: falta configurar Supabase."
        );

        if (esPaginaCuenta) {
            mostrarMensaje(
                "No se pudo conectar con Supabase. " +
                "Revisa supabase-config.js.",
                "error"
            );
        }

        return;
    }

    /* =====================================
       MOSTRAR SESIÓN ACTIVA
    ===================================== */

    function mostrarCuenta(usuario) {
        if (!esPaginaCuenta || !usuario) return;

        formLogin.hidden = true;
        formRegistro.hidden = true;
        formRecuperar.hidden = true;
        formNuevaClave.hidden = true;

        cuentaActiva.hidden = false;

        if (cuentaTabs) {
            cuentaTabs.hidden = true;
        }

        const nombre =
            usuario.user_metadata?.nombre ||
            usuario.email?.split("@")[0] ||
            "Estudiante";

        titulo.textContent = "¡Bienvenido a Becalia!";

        descripcion.textContent =
            "Tu cuenta está lista para continuar.";

        $("cuentaNombreActivo").textContent = nombre;

        $("cuentaCorreoActivo").textContent =
            usuario.email || "";

        mostrarMensaje("");
    }

    /* =====================================
       ACTUALIZAR NAVBAR
    ===================================== */

    function actualizarNavbar(usuario) {
        const zona = document.querySelector(".topbar-cuenta");

        if (!zona) return;

        const invitado = zona.querySelector(".estado-cuenta");
        const iniciar = zona.querySelector(".btn-iniciar-sesion");
        const crear = zona.querySelector(".btn-crear-cuenta");

        let cerrar = zona.querySelector(".btn-cerrar-sesion");

        if (!usuario) {
            if (invitado) invitado.textContent = "Invitado";
            if (iniciar) iniciar.hidden = false;
            if (crear) crear.hidden = false;

            if (cerrar) cerrar.remove();
            return;
        }

        const nombre =
            usuario.user_metadata?.nombre ||
            usuario.email?.split("@")[0] ||
            "Estudiante";

        if (invitado) invitado.textContent = nombre;

        if (iniciar) iniciar.hidden = true;
        if (crear) crear.hidden = true;

        if (!cerrar) {
            cerrar = document.createElement("button");

            cerrar.type = "button";
            cerrar.className = "btn-cerrar-sesion";
            cerrar.textContent = "Cerrar sesión";

            zona.appendChild(cerrar);

            cerrar.addEventListener("click", async () => {
                const { error } = await supabase.auth.signOut();

                if (error) {
                    alert("No se pudo cerrar la sesión.");
                }
            });
        }
    }

    /* =====================================
       REVISAR SESIÓN ACTUAL
    ===================================== */

    const { data: sesion } =
        await supabase.auth.getSession();

    const usuarioActual = sesion.session?.user || null;

    actualizarNavbar(usuarioActual);

    if (usuarioActual) {
        mostrarCuenta(usuarioActual);
    }

    supabase.auth.onAuthStateChange((evento, session) => {
        actualizarNavbar(session?.user || null);

        if (evento === "PASSWORD_RECOVERY") {
            mostrarFormulario("nueva");
            mostrarMensaje(
                "Escribe tu nueva contraseña.",
                "exito"
            );
        }

        if (evento === "SIGNED_IN" && session?.user) {
            mostrarCuenta(session.user);
        }

        if (evento === "SIGNED_OUT" && esPaginaCuenta) {
            mostrarFormulario("login");
        }
    });

    if (!esPaginaCuenta) return;

    /* =====================================
       INICIAR SESIÓN
    ===================================== */

    formLogin.addEventListener("submit", async (evento) => {
        evento.preventDefault();

        const correo = $("loginCorreo").value.trim();
        const clave = $("loginClave").value;

        const boton = $("btnLogin");

        boton.disabled = true;

        try {
            const { data, error } =
                await supabase.auth.signInWithPassword({
                    email: correo,
                    password: clave
                });

            if (error) throw error;

            if (data.user) {
                mostrarCuenta(data.user);
            }

        } catch (error) {
            console.error(error);

            mostrarMensaje(
                "No se pudo iniciar sesión. " +
                "Revisa tu correo, contraseña y " +
                "confirmación de cuenta.",
                "error"
            );

        } finally {
            boton.disabled = false;
        }
    });

    /* =====================================
       CREAR CUENTA
    ===================================== */

    formRegistro.addEventListener("submit", async (evento) => {
        evento.preventDefault();

        const nombre = $("registroNombre").value.trim();
        const correo = $("registroCorreo").value.trim();
        const clave = $("registroClave").value;
        const confirmar = $("registroConfirmar").value;

        if (nombre.length < 2) {
            mostrarMensaje(
                "Escribe un nombre válido.",
                "error"
            );
            return;
        }

        if (clave.length < 8) {
            mostrarMensaje(
                "La contraseña debe tener mínimo 8 caracteres.",
                "error"
            );
            return;
        }

        if (clave !== confirmar) {
            mostrarMensaje(
                "Las contraseñas no coinciden.",
                "error"
            );
            return;
        }

        const boton = $("btnRegistro");

        boton.disabled = true;

        try {
            const { data, error } =
                await supabase.auth.signUp({
                    email: correo,
                    password: clave,

                    options: {
                        data: {
                            nombre: nombre
                        },

                        emailRedirectTo:
                            window.location.origin +
                            window.location.pathname
                    }
                });

            if (error) throw error;

            if (data.session && data.user) {
                mostrarCuenta(data.user);
            } else {
                mostrarMensaje(
                    "¡Cuenta registrada! " +
                    "Revisa tu correo para confirmar tu cuenta.",
                    "exito"
                );
            }

        } catch (error) {
            console.error(error);

            mostrarMensaje(
                error.message ||
                "No se pudo crear la cuenta.",
                "error"
            );

        } finally {
            boton.disabled = false;
        }
    });

    /* =====================================
       RECUPERAR CONTRASEÑA
    ===================================== */

    formRecuperar.addEventListener("submit", async (evento) => {
        evento.preventDefault();

        const correo = $("recuperarCorreo").value.trim();
        const boton = $("btnRecuperar");

        boton.disabled = true;

        try {
            const { error } =
                await supabase.auth.resetPasswordForEmail(
                    correo,
                    {
                        redirectTo:
                            window.location.origin +
                            window.location.pathname
                    }
                );

            if (error) throw error;

            mostrarMensaje(
                "Si el correo está registrado, " +
                "recibirás un enlace de recuperación.",
                "exito"
            );

        } catch (error) {
            console.error(error);

            mostrarMensaje(
                "No se pudo enviar el enlace.",
                "error"
            );

        } finally {
            boton.disabled = false;
        }
    });

    /* =====================================
       CAMBIAR CONTRASEÑA
    ===================================== */

    formNuevaClave.addEventListener("submit", async (evento) => {
        evento.preventDefault();

        const clave = $("nuevaClave").value;

        if (clave.length < 8) {
            mostrarMensaje(
                "Usa mínimo 8 caracteres.",
                "error"
            );
            return;
        }

        const boton = $("btnNuevaClave");

        boton.disabled = true;

        try {
            const { error } =
                await supabase.auth.updateUser({
                    password: clave
                });

            if (error) throw error;

            const { data } = await supabase.auth.getUser();

            if (data.user) {
                mostrarCuenta(data.user);

                mostrarMensaje(
                    "Contraseña actualizada correctamente.",
                    "exito"
                );
            }

        } catch (error) {
            console.error(error);

            mostrarMensaje(
                "No se pudo actualizar la contraseña.",
                "error"
            );

        } finally {
            boton.disabled = false;
        }
    });

    /* =====================================
       CERRAR SESIÓN
    ===================================== */

    $("cuentaSalir").addEventListener("click", async () => {
        const { error } = await supabase.auth.signOut();

        if (error) {
            mostrarMensaje(
                "No se pudo cerrar sesión.",
                "error"
            );
        }
    });
});

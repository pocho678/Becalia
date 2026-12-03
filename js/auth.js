/* BECALIA - Cuentas demostrativas locales (sin servidor). */
const BecaliaAuth = {
    claveSesion: 'becalia_sesion',
    claveUsuarios: 'becalia_cuentas_v1',
    usuarioDemo: { nombre: 'Estudiante Becalia', correo: 'estudiante@becalia.com', clave: 'Becalia123' },
    normalizar(correo) { return correo.trim().toLowerCase(); },
    cuentas() {
        const datos = JSON.parse(localStorage.getItem(this.claveUsuarios) || '[]');
        if (!Array.isArray(datos)) throw new Error('No se pueden leer las cuentas locales.');
        return datos;
    },
    async derivar(clave, sal) {
        if (!globalThis.crypto?.subtle) throw new Error('Abre Becalia desde HTTPS o Live Server para crear cuentas.');
        const encoder = new TextEncoder();
        const base = await crypto.subtle.importKey('raw', encoder.encode(clave), 'PBKDF2', false, ['deriveBits']);
        const bytes = await crypto.subtle.deriveBits({name:'PBKDF2', hash:'SHA-256', salt:encoder.encode(sal), iterations:600000}, base, 256);
        return Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2,'0')).join('');
    },
    async registrar(nombre, correo, clave, confirmar) {
        nombre = nombre.trim(); correo = this.normalizar(correo);
        if (nombre.length < 2 || nombre.length > 60 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) throw new Error('Ingresa un nombre y correo válidos.');
        if (clave.length < 8) throw new Error('La contraseña debe tener al menos 8 caracteres.');
        if (clave !== confirmar) throw new Error('Las contraseñas no coinciden.');
        if (correo === this.usuarioDemo.correo || this.cuentas().some(c => c.correo === correo)) throw new Error('Ya existe una cuenta con ese correo.');
        const sal = Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2,'0')).join('');
        const hash = await this.derivar(clave, sal);
        const cuentas = this.cuentas();
        if (cuentas.some(c => c.correo === correo)) throw new Error('Ya existe una cuenta con ese correo.');
        cuentas.push({nombre, correo, sal, hash});
        localStorage.setItem(this.claveUsuarios, JSON.stringify(cuentas));
    },
    async iniciarSesion(correo, clave) {
        correo = this.normalizar(correo);
        let cuenta;
        if (correo === this.usuarioDemo.correo) {
            if (clave !== this.usuarioDemo.clave) return false;
            cuenta = this.usuarioDemo;
        } else {
            cuenta = this.cuentas().find(c => c.correo === correo);
            if (!cuenta || await this.derivar(clave, cuenta.sal) !== cuenta.hash) return false;
        }
        sessionStorage.setItem(this.claveSesion, JSON.stringify({nombre:cuenta.nombre, correo:cuenta.correo}));
        return true;
    },
    obtenerUsuario() { return BecaliaStorage.usuario(); },
    sesionActiva() { return Boolean(this.obtenerUsuario()); },
    cerrarSesion() { sessionStorage.removeItem(this.claveSesion); }
};

document.addEventListener('DOMContentLoaded', () => {
    const $ = id => document.getElementById(id);
    const login = $('formLogin'), registro = $('formRegistro');
    if (!login) return;
    if (BecaliaAuth.sesionActiva()) { location.replace('../index.html'); return; }
    const mensaje = (texto, error = false) => {
        $('cuentaMensaje').textContent = texto;
        $('cuentaMensaje').style.color = error ? '#B52A50' : '#26865F';
    };
    function modo(crear) {
        login.hidden = crear; registro.hidden = !crear; $('cuentaDemo').hidden = crear;
        $('tabLogin').classList.toggle('active', !crear); $('tabRegistro').classList.toggle('active', crear);
        $('tabLogin').setAttribute('aria-pressed', String(!crear)); $('tabRegistro').setAttribute('aria-pressed', String(crear));
        $('cuentaTitulo').textContent = crear ? '¡Crea tu espacio Becalia!' : '¡Qué bueno verte de nuevo!';
        document.querySelector('.cuenta-subtitulo').textContent = crear ? 'Registra tus datos para comenzar.' : 'Ingresa tus datos para continuar.';
        mensaje('');
    }
    $('tabLogin').addEventListener('click', () => modo(false));
    $('tabRegistro').addEventListener('click', () => modo(true));
    $('btnDemo').addEventListener('click', () => {
        $('loginCorreo').value = BecaliaAuth.usuarioDemo.correo;
        $('loginClave').value = BecaliaAuth.usuarioDemo.clave;
        mensaje('Cuenta de demostración lista para ingresar.');
    });
    async function procesar(form, accion) {
        const boton = form.querySelector('[type="submit"]');
        boton.disabled = true;
        try { await accion(); } catch (error) { mensaje(error.message || 'No se pudo completar la operación.', true); }
        finally { boton.disabled = false; }
    }
    login.addEventListener('submit', e => {
        e.preventDefault();
        procesar(login, async () => {
            if (await BecaliaAuth.iniciarSesion($('loginCorreo').value, $('loginClave').value)) location.replace('../index.html');
            else mensaje('El correo o la contraseña son incorrectos.', true);
        });
    });
    registro.addEventListener('submit', e => {
        e.preventDefault();
        procesar(registro, async () => {
            const correo = $('registroCorreo').value;
            await BecaliaAuth.registrar($('registroNombre').value, correo, $('registroClave').value, $('registroConfirmar').value);
            registro.reset(); modo(false); $('loginCorreo').value = correo; $('loginClave').value = '';
            mensaje('Cuenta creada. Ya puedes iniciar sesión.'); $('loginClave').focus();
        });
    });
});

/* Datos de cada cuenta, separados por correo normalizado. */
const BecaliaStorage = {
    usuario() {
        try {
            const usuario = JSON.parse(sessionStorage.getItem('becalia_sesion'));
            return usuario && typeof usuario.correo === 'string' && usuario.correo ? usuario : null;
        } catch { return null; }
    },
    prefijo() {
        const usuario = this.usuario();
        return usuario ? 'becalia_usuario:' + encodeURIComponent(usuario.correo.trim().toLowerCase()) + ':' : null;
    },
    getItem(clave) {
        const prefijo = this.prefijo();
        return prefijo ? localStorage.getItem(prefijo + clave) : null;
    },
    setItem(clave, valor) {
        const prefijo = this.prefijo();
        if (prefijo) localStorage.setItem(prefijo + clave, valor);
    },
    claveEvento(evento) {
        const prefijo = this.prefijo();
        return prefijo && evento.key?.startsWith(prefijo) ? evento.key.slice(prefijo.length) : null;
    }
};


/*
* BECALIA - OPORTUNIDADES GUARDADAS
*/

const BecaliaGuardadas = {

clave: "becalia_guardadas",

obtener() {
    try {
        const datos = JSON.parse(
            BecaliaStorage.getItem(this.clave) || "[]"
        );

        return Array.isArray(datos) ? datos : [];

    } catch (error) {
        console.error(
            "Error al recuperar guardadas:",
            error
        );

        return [];
    }
},

estaGuardada(id) {
    return this.obtener().includes(id);
},

alternar(id) {

    const guardadas = this.obtener();

    let actualizadas;

    if (guardadas.includes(id)) {
        if (!window.confirm("¿Quitar esta beca de guardadas? Tus notas y avances se conservarán y podrás recuperarlos al guardarla otra vez.")) return;

        actualizadas = guardadas.filter(
            becaId => becaId !== id
        );

    } else {

        actualizadas = [...guardadas, id];
    }

    try {
        BecaliaStorage.setItem(
            this.clave,
            JSON.stringify(actualizadas)
        );
    } catch (error) {
        console.error(
            "No se pudieron guardar los cambios:",
            error
        );
        return;
    }

    this.actualizarInterfaz();

    document.dispatchEvent(
        new CustomEvent("becalia:guardadas-cambiadas")
    );
},

actualizarInterfaz() {

    const guardadas = this.obtener();

    const contador = document.getElementById(
        "totalGuardadas"
    );

    if (contador) {
        contador.textContent = guardadas.length;
    }

    document.querySelectorAll(
        ".guardar-btn"
    ).forEach(boton => {

        const id = boton.dataset.beca;

        const guardada = guardadas.includes(id);

        boton.textContent = guardada ? "♥" : "♡";

        boton.setAttribute(
            "aria-pressed",
            String(guardada)
        );

        const nombre = boton.dataset.nombre || "beca";

        boton.setAttribute(
            "aria-label",
            guardada
                ? `Quitar ${nombre} de guardadas`
                : `Guardar ${nombre}`
        );
    });
},

iniciar() {

    document.addEventListener("click", (evento) => {

        const boton = evento.target.closest(
            ".guardar-btn"
        );

        if (!boton) return;

        const id = boton.dataset.beca;

        if (id) {
            this.alternar(id);
        }
    });

    this.actualizarInterfaz();
}
};

document.addEventListener("DOMContentLoaded", () => {
BecaliaGuardadas.iniciar();
});


/*
* BECALIA - PREPARACIÓN DE POSTULACIONES
*/

const BecaliaPreparacion = {

clave: "becalia_postulaciones",

obtener() {

try {
    const datos = JSON.parse(
        localStorage.getItem(this.clave) || "[]"
    );

    return Array.isArray(datos) ? datos : [];

} catch {
    return [];
}
},

actualizarInicio() {

const postulaciones = this.obtener();

const contador = document.getElementById(
    "totalPostulaciones"
);

const vacio = document.getElementById(
    "preparacionVacia"
);

const contenido = document.getElementById(
    "preparacionContenido"
);

if (contador) {
    contador.textContent = postulaciones.length;
}

if (!vacio || !contenido) return;

if (postulaciones.length === 0) {

    vacio.hidden = false;
    contenido.hidden = true;

} else {

    vacio.hidden = true;
    contenido.hidden = false;

    contenido.replaceChildren();

    const mensaje = document.createElement("p");

    mensaje.textContent =
        `Tienes ${postulaciones.length} postulación(es) registradas.`;

    contenido.appendChild(mensaje);
}
}
};

document.addEventListener("DOMContentLoaded", () => {
BecaliaPreparacion.actualizarInicio();
});

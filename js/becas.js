
/*
* BECALIA - PRESENTACIÓN DE BECAS
*/

const BecaliaBecas = {

crearTarjeta(beca) {

    const articulo = document.createElement("article");
    articulo.className = "beca-card";

    const imagenContenedor = document.createElement("div");
    imagenContenedor.className = "beca-imagen";

    const imagen = document.createElement("img");
    imagen.src = `assets/images/${beca.imagen}`;
    imagen.alt = `Ilustración de ${beca.pais}`;
    imagen.loading = "lazy";

    const estado = document.createElement("span");
    estado.className = "estado abierta";
    estado.textContent = "Convocatoria de ejemplo";

    imagenContenedor.append(imagen, estado);

    const informacion = document.createElement("div");
    informacion.className = "beca-info";

    const nombre = document.createElement("h3");
    nombre.textContent = beca.nombre;

    const institucion = document.createElement("p");
    institucion.className = "institucion";
    institucion.textContent = beca.institucion;

    const lista = document.createElement("ul");

    [
        `⌖ ${beca.pais}`,
        `♧ ${beca.nivel}`,
        "▣ Consultar plazo oficial"
    ].forEach(texto => {

        const elemento = document.createElement("li");
        elemento.textContent = texto;
        lista.appendChild(elemento);
    });

    const acciones = document.createElement("div");
    acciones.className = "beca-acciones";

    const enlace = document.createElement("a");
    enlace.className = "btn-beca";
    enlace.href =
        `pages/detalle.html?beca=${encodeURIComponent(beca.id)}`;

    enlace.textContent = "Ver oportunidad";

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

    informacion.append(
        nombre,
        institucion,
        lista,
        acciones
    );

    articulo.append(imagenContenedor, informacion);

    return articulo;
},

mostrarInicio() {

    const contenedor = document.getElementById(
        "becasGrid"
    );

    if (!contenedor) return;

    contenedor.replaceChildren();

    BECALIA_BECAS.forEach(beca => {

        contenedor.appendChild(
            this.crearTarjeta(beca)
        );
    });

    if (typeof BecaliaGuardadas !== "undefined") {
        BecaliaGuardadas.actualizarInterfaz();
    }
}
};

document.addEventListener("DOMContentLoaded", () => {
BecaliaBecas.mostrarInicio();
});


/*
* BECALIA - CALENDARIO
*/

const BecaliaCalendario = {

clave: "becalia_eventos",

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

    const eventos = this.obtener()
        .filter(evento => {
            return evento &&
                typeof evento.fecha === "string" &&
                /^\d{4}-\d{2}-\d{2}$/.test(evento.fecha) &&
                evento.fecha >= this.fechaHoy();
        })
        .sort((a, b) => a.fecha.localeCompare(b.fecha));

    const vacio = document.getElementById(
        "fechasVacias"
    );

    const lista = document.getElementById(
        "listaProximasFechas"
    );

    const proximaFecha = document.getElementById(
        "proximaFecha"
    );

    if (eventos.length === 0) {

        if (vacio) vacio.hidden = false;
        if (lista) lista.hidden = true;

        if (proximaFecha) {
            proximaFecha.textContent =
                "Sin fechas registradas";
        }

        return;
    }

    if (vacio) vacio.hidden = true;

    if (lista) {
        lista.hidden = false;
        lista.replaceChildren();

        eventos.slice(0, 4).forEach(evento => {

            const item = document.createElement("div");
            item.className = "fecha-item";

            const badge = document.createElement("div");
            badge.className = "fecha-badge";

            const fecha = this.formatearFecha(evento.fecha);
            badge.textContent = fecha;

            const info = document.createElement("div");

            const titulo = document.createElement("strong");
            titulo.textContent =
                evento.titulo || "Actividad pendiente";

            info.appendChild(titulo);

            item.append(badge, info);
            lista.appendChild(item);
        });
    }

    if (proximaFecha) {
        proximaFecha.textContent = this.formatearFecha(
            eventos[0].fecha
        );
    }
},

fechaHoy() {
    const hoy = new Date();
    const local = new Date(
        hoy.getTime() - hoy.getTimezoneOffset() * 60000
    );

    return local.toISOString().slice(0, 10);
},

formatearFecha(fecha) {
    const [anio, mes, dia] = fecha.split("-").map(Number);

    return new Intl.DateTimeFormat("es-PE", {
        day: "numeric",
        month: "short"
    }).format(new Date(anio, mes - 1, dia));
}
};

document.addEventListener("DOMContentLoaded", () => {
BecaliaCalendario.actualizarInicio();
});

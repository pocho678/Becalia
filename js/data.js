/* Becalia: programas reales. Resúmenes de consulta académica; verificar bases oficiales. */
const BECALIA_BECAS = [
    {
        "id": "mext",
        "nombre": "Beca MEXT",
        "institucion": "Gobierno de Japón",
        "pais": "Japón",
        "nivel": "Pregrado / Posgrado",
        "imagen": "beca-mext.jpg",
        "estado": "cerrada",
        "descripcion": "Oportunidad educativa del Gobierno de Japón."
    },
    {
        "id": "erasmus",
        "nombre": "Erasmus+",
        "institucion": "Unión Europea",
        "pais": "Europa",
        "nivel": "Pregrado / Posgrado",
        "imagen": "beca-erasmus.png",
        "estado": "sin-confirmar",
        "descripcion": "Programa europeo de educación y movilidad."
    },
    {
        "id": "alianza",
        "nombre": "Beca Alianza del Pacífico",
        "institucion": "Alianza del Pacífico",
        "pais": "América Latina",
        "nivel": "Pregrado / Posgrado",
        "imagen": "beca-alianza.png",
        "estado": "cerrada",
        "descripcion": "Oportunidad de movilidad académica internacional."
    }
];

const BECALIA_EXPLORAR_EXTRA = [
    {
        "id": "canada",
        "nombre": "Beca ELAP — Líderes Emergentes en las Américas",
        "institucion": "Gobierno de Canadá",
        "pais": "Canadá",
        "nivel": "Pregrado / Posgrado",
        "imagen": "beca-canada.png",
        "estado": "cerrada",
        "apoyos": [
            "Matrícula",
            "Manutención"
        ],
        "descripcion": "Intercambio de estudios o investigación en Canadá para estudiantes de América Latina y el Caribe, incluido Perú."
    },
    {
        "id": "carolina",
        "nombre": "Beca Fundación Carolina",
        "institucion": "Fundación Carolina",
        "pais": "España",
        "nivel": "Posgrado",
        "imagen": "Beca-Fundacion.png",
        "estado": "cerrada",
        "apoyos": [],
        "descripcion": "Programa de estudios de posgrado."
    },
    {
        "id": "talento-peru",
        "nombre": "Beca 18",
        "institucion": "Pronabec",
        "pais": "Perú",
        "nivel": "Pregrado",
        "imagen": "Beca-talento.png",
        "estado": "cerrada",
        "apoyos": [
            "Matrícula",
            "Manutención"
        ],
        "descripcion": "Beca integral para que jóvenes peruanos con alto rendimiento y condiciones de vulnerabilidad o situaciones especiales accedan a educación superior."
    },
    {
        "id": "horizonte-escolar",
        "nombre": "Beca Perú",
        "institucion": "Pronabec e instituciones privadas",
        "pais": "Perú",
        "nivel": "Pregrado",
        "imagen": "Beca-Horizonte.png",
        "estado": "cerrada",
        "apoyos": [],
        "descripcion": "Becas ofrecidas por instituciones privadas para que peruanos egresados de secundaria inicien estudios superiores."
    },
    {
        "id": "innovacion-salud",
        "nombre": "Medical Science Graduate Program Scholarship",
        "institucion": "Universidad de Alberta",
        "pais": "Canadá",
        "nivel": "Posgrado",
        "imagen": "Beca-Salud.png",
        "estado": "cerrada",
        "apoyos": [
            "Manutención"
        ],
        "descripcion": "Apoyo para estudiantes de maestría o doctorado con tesis del Medical Sciences Graduate Program."
    },
    {
        "id": "creatividad-global",
        "nombre": "Becas de Grado IED",
        "institucion": "Istituto Europeo di Design",
        "pais": "España",
        "nivel": "Pregrado",
        "imagen": "Beca-creatividad.png",
        "estado": "abierta",
        "apoyos": [
            "Matrícula"
        ],
        "descripcion": "Concurso de ayudas para estudios de grado en diseño y áreas creativas en España, curso 2027/2028."
    }
];

const BECALIA_DATOS_FILTROS = {
    "mext": {
        "niveles": [
            "Pregrado",
            "Posgrado"
        ],
        "areas": [
            "Todas"
        ],
        "destinos": [
            "Japón"
        ],
        "modalidades": [
            "Presencial"
        ],
        "apoyos": [
            "Matrícula",
            "Manutención",
            "Pasajes"
        ],
        "estado": "cerrada",
        "fechaCierre": "2026-06-08"
    },
    "erasmus": {
        "niveles": [
            "Pregrado",
            "Posgrado"
        ],
        "areas": [
            "Todas"
        ],
        "destinos": [
            "España",
            "Europa"
        ],
        "modalidades": [
            "Presencial"
        ],
        "apoyos": [],
        "estado": "sin-confirmar",
        "fechaCierre": null
    },
    "alianza": {
        "niveles": [
            "Pregrado",
            "Posgrado"
        ],
        "areas": [
            "Ingeniería y tecnología",
            "Ciencias sociales",
            "Ciencias naturales",
            "Administración y negocios"
        ],
        "destinos": [
            "América Latina",
            "Chile",
            "Colombia",
            "México"
        ],
        "modalidades": [
            "Presencial"
        ],
        "apoyos": [
            "Matrícula",
            "Pasajes"
        ],
        "estado": "cerrada",
        "fechaCierre": null
    },
    "canada": {
        "niveles": [
            "Pregrado",
            "Posgrado"
        ],
        "areas": [
            "Todas"
        ],
        "destinos": [
            "Canadá"
        ],
        "modalidades": [
            "Presencial"
        ],
        "apoyos": [
            "Matrícula",
            "Manutención"
        ],
        "estado": "cerrada",
        "fechaCierre": null
    },
    "carolina": {
        "niveles": [
            "Posgrado"
        ],
        "areas": [
            "Ciencias sociales",
            "Humanidades"
        ],
        "destinos": [
            "España"
        ],
        "modalidades": [
            "Presencial",
            "Semipresencial"
        ],
        "apoyos": [],
        "estado": "cerrada",
        "fechaCierre": "2026-03-02"
    },
    "talento-peru": {
        "niveles": [
            "Pregrado"
        ],
        "areas": [
            "Todas"
        ],
        "destinos": [
            "Perú"
        ],
        "modalidades": [
            "Presencial"
        ],
        "apoyos": [
            "Matrícula",
            "Manutención"
        ],
        "estado": "cerrada",
        "fechaCierre": "2026-10-18"
    },
    "horizonte-escolar": {
        "niveles": [
            "Pregrado"
        ],
        "areas": [
            "Todas"
        ],
        "destinos": [
            "Perú"
        ],
        "modalidades": [
            "Presencial"
        ],
        "apoyos": [],
        "estado": "cerrada",
        "fechaCierre": "2026-07-08"
    },
    "innovacion-salud": {
        "niveles": [
            "Posgrado"
        ],
        "areas": [
            "Ciencias de la salud",
            "Ciencias naturales"
        ],
        "destinos": [
            "Canadá"
        ],
        "modalidades": [
            "Presencial"
        ],
        "apoyos": [
            "Manutención"
        ],
        "estado": "cerrada",
        "fechaCierre": "2026-01-30"
    },
    "creatividad-global": {
        "niveles": [
            "Pregrado"
        ],
        "areas": [
            "Arte y diseño"
        ],
        "destinos": [
            "España",
            "Europa"
        ],
        "modalidades": [
            "Presencial"
        ],
        "apoyos": [
            "Matrícula"
        ],
        "estado": "abierta",
        "fechaCierre": "2026-12-03"
    }
};

const BECALIA_INFORMACION = {
    "mext": {
        "descripcion": "Estudia en Japón con una beca del Gobierno japonés dirigida a estudiantes internacionales.",
        "destacado": "MEXT cubre tasas académicas, estipendio y pasajes bajo las condiciones de cada modalidad. El alojamiento no es automáticamente gratuito.",
        "duracion": "Según modalidad: consultar guía de pregrado o posgrado",
        "apertura": "2026-04-28",
        "cierre": "2026-06-08",
        "resultados": null,
        "requisitos": [
            "Acreditar estudios previos para el nivel elegido.",
            "Presentar un historial académico satisfactorio.",
            "Cumplir las condiciones de admisión académica."
        ],
        "adicionales": [
            "Cumplir los criterios de nacionalidad y edad.",
            "Participar en las evaluaciones de selección.",
            "Acreditar conocimientos de japonés o inglés, según la modalidad."
        ],
        "beneficios": [
            "Matrícula",
            "Manutención",
            "Pasajes"
        ],
        "documentos": [
            "Formulario de solicitud",
            "Certificados de estudios",
            "Historial de calificaciones",
            "Carta de recomendación",
            "Certificado médico",
            "Documentación de idioma"
        ],
        "verificado": true
    },
    "erasmus": {
        "descripcion": "Amplía tu formación mediante programas de intercambio y estudios internacionales en Europa.",
        "destacado": "La movilidad y los másteres conjuntos tienen reglas de financiación diferentes. Consulta la ayuda concedida por tu institución o consorcio.",
        "duracion": "Movilidad de estudios: 2 a 12 meses; máster conjunto: 1 a 2 años",
        "apertura": null,
        "cierre": null,
        "resultados": null,
        "requisitos": [
            "Cumplir el perfil académico del programa elegido.",
            "Presentar certificados académicos.",
            "Acreditar el idioma de enseñanza solicitado."
        ],
        "adicionales": [
            "Postular mediante la institución o consorcio correspondiente.",
            "Presentar una carta de motivación.",
            "Cumplir las condiciones de movilidad internacional."
        ],
        "beneficios": [],
        "documentos": [
            "Pasaporte",
            "Historial académico",
            "Currículum vitae",
            "Carta de motivación",
            "Certificado de idioma",
            "Cartas de recomendación"
        ],
        "verificado": true
    },
    "alianza": {
        "descripcion": "Realiza una experiencia de intercambio académico en países de la Alianza del Pacífico.",
        "destacado": "Promueve la movilidad estudiantil y el intercambio de conocimientos entre instituciones latinoamericanas.",
        "duracion": "Pregrado: hasta 6 meses; modalidad II: 4 semanas a 6 meses",
        "apertura": null,
        "cierre": null,
        "resultados": null,
        "requisitos": [
            "Tener nacionalidad peruana para la preselección en Perú.",
            "Contar con aceptación definitiva de una institución elegible del país de destino.",
            "Acreditar vínculo académico y permiso de la institución de origen.",
            "En pregrado, acreditar al menos 50 % de la malla aprobada y el promedio exigido por destino."
        ],
        "adicionales": [
            "Presentar recomendación académica y carta de motivos.",
            "Confirmar las condiciones de salud y convalidación."
        ],
        "beneficios": [
            "Matrícula",
            "Pasajes"
        ],
        "documentos": [
            "Documento de identidad",
            "Constancia de matrícula",
            "Historial de notas",
            "Carta de aceptación",
            "Carta de recomendación",
            "Carta de motivos",
            "Permiso y convalidación de la institución de origen"
        ],
        "verificado": true
    },
    "canada": {
        "descripcion": "Intercambio de estudios o investigación en Canadá para estudiantes de América Latina y el Caribe, incluido Perú.",
        "destacado": "Ayuda de movilidad de CAD 8,600 por cuatro meses o CAD 12,400 por cinco a seis meses de posgrado, según condiciones del programa. La institución canadiense exime su matrícula; se mantiene la matrícula de origen.",
        "duracion": "4 a 6 meses",
        "apertura": null,
        "cierre": null,
        "resultados": null,
        "requisitos": [
            "Ser ciudadano de un país elegible, como Perú.",
            "Estar matriculado a tiempo completo en una institución elegible y pagar allí la matrícula durante la movilidad."
        ],
        "adicionales": [
            "La institución canadiense selecciona y presenta a los candidatos; no hay solicitud individual directa.",
            "No tener ciudadanía ni residencia permanente canadiense, ni solicitud pendiente de estas.",
            "Consultar restricciones de financiamiento y plazos internos."
        ],
        "beneficios": [
            "Matrícula",
            "Manutención"
        ],
        "documentos": [
            "Declaración de privacidad firmada (PNS)",
            "Documentos adicionales solicitados por la institución"
        ],
        "verificado": true
    },
    "carolina": {
        "descripcion": "Accede a oportunidades de posgrado y especialización en instituciones españolas.",
        "destacado": "La cobertura depende de cada programa: puede incluir parte de matrícula y otros conceptos. Revisa su ficha oficial.",
        "duracion": "Según programa de posgrado",
        "apertura": "2026-01-12",
        "cierre": "2026-03-02",
        "resultados": null,
        "requisitos": [
            "Contar con título universitario.",
            "Cumplir el perfil del programa de posgrado.",
            "Acreditar formación académica relacionada."
        ],
        "adicionales": [
            "Cumplir los criterios de nacionalidad y residencia.",
            "Completar la solicitud correspondiente.",
            "Presentar la documentación requerida por el posgrado."
        ],
        "beneficios": [],
        "documentos": [
            "Documento de identidad",
            "Título universitario",
            "Historial académico",
            "Currículum vitae",
            "Documentos del programa seleccionado"
        ],
        "verificado": true
    },
    "talento-peru": {
        "descripcion": "Beca integral para que jóvenes peruanos con alto rendimiento y condiciones de vulnerabilidad o situaciones especiales accedan a educación superior.",
        "destacado": "Financia estudios y conceptos no académicos según la modalidad y las bases del concurso.",
        "duracion": "Duración de la carrera",
        "apertura": null,
        "cierre": "2026-10-18",
        "resultados": null,
        "requisitos": [
            "Tener nacionalidad peruana.",
            "Cursar el último año de secundaria o haber egresado, según las bases.",
            "Cumplir los criterios académicos y de la modalidad elegida."
        ],
        "adicionales": [
            "La modalidad ordinaria exige condiciones socioeconómicas conforme a las bases.",
            "Para la etapa de selección, revisar la admisión en una institución y programa elegibles."
        ],
        "beneficios": [
            "Matrícula",
            "Manutención"
        ],
        "documentos": [
            "DNI",
            "Información académica de secundaria",
            "Formatos y documentos exigidos por la modalidad"
        ],
        "verificado": true
    },
    "horizonte-escolar": {
        "descripcion": "Becas ofrecidas por instituciones privadas para que peruanos egresados de secundaria inicien estudios superiores.",
        "destacado": "La cobertura depende de cada institución y vacante; consulta la oferta oficial. No se garantiza manutención ni cobertura integral.",
        "duracion": "Hasta finalizar la carrera, según la oferta",
        "apertura": "2026-06-15",
        "cierre": "2026-07-08",
        "resultados": "2026-08-04",
        "requisitos": [
            "Tener nacionalidad peruana.",
            "Haber culminado secundaria reconocida por el Ministerio de Educación.",
            "Haber ingresado a una institución, sede y programa elegibles."
        ],
        "adicionales": [
            "Cumplir requisitos particulares de la institución.",
            "Presentar formatos y declaraciones juradas del módulo de postulación."
        ],
        "beneficios": [],
        "documentos": [
            "DNI",
            "Acreditación de estudios secundarios",
            "Constancia de admisión",
            "Formatos y declaraciones juradas"
        ],
        "verificado": true
    },
    "innovacion-salud": {
        "descripcion": "Apoyo para estudiantes de maestría o doctorado con tesis del Medical Sciences Graduate Program.",
        "destacado": "Contribución de CAD 6,500 al estipendio durante doce meses; no equivale a una beca integral.",
        "duracion": "12 meses de financiamiento",
        "apertura": null,
        "cierre": "2026-01-30",
        "resultados": null,
        "requisitos": [
            "Estar matriculado a tiempo completo o admitido para el semestre de invierno correspondiente en MSc o PhD con tesis del MSGP.",
            "Cumplir las condiciones académicas y del departamento participante."
        ],
        "adicionales": [
            "Revisar los límites de años de financiamiento del programa.",
            "Verificar incompatibilidades con otras ayudas."
        ],
        "beneficios": [
            "Manutención"
        ],
        "documentos": [
            "Formulario vigente firmado",
            "Historial académico actualizado",
            "Carta de referencia académica",
            "Hoja de financiamiento preparada por el departamento"
        ],
        "verificado": true
    },
    "creatividad-global": {
        "descripcion": "Concurso de ayudas para estudios de grado en diseño y áreas creativas en España, curso 2027/2028.",
        "destacado": "Hasta el 50 % de la tasa del curso, según las bases; no incluye automáticamente alojamiento ni pasajes.",
        "duracion": "Según el grado elegido",
        "apertura": null,
        "cierre": "2026-12-03",
        "resultados": null,
        "requisitos": [
            "Tener entre 18 y 28 años al 31/12/2027.",
            "Disponer del título de bachillerato o equivalente antes del 30/09/2027.",
            "Cumplir los requisitos de idioma del concurso."
        ],
        "adicionales": [
            "Inscribirse mediante el formulario oficial.",
            "Presentar portafolio o proyecto creativo según las bases y participar en la entrevista de admisión."
        ],
        "beneficios": [
            "Matrícula"
        ],
        "documentos": [
            "Formulario de inscripción",
            "Portafolio o proyecto creativo",
            "Acreditación de bachillerato o equivalente",
            "Documentación de idioma según las bases"
        ],
        "verificado": true
    }
};

const BECALIA_FUENTES = {
    "mext": {
        "institucion": "Embajada del Japón en el Perú",
        "bases": "https://www.pe.emb-japan.go.jp/itpr_es/becas.html",
        "postulacion": "https://www.pe.emb-japan.go.jp/itpr_es/becas.html",
        "consulta": "https://www.pe.emb-japan.go.jp/itpr_es/faq_becas.html",
        "guia": "https://www.pe.emb-japan.go.jp/itpr_es/beca_pregrado_27.html",
        "alcance": "Convocatoria 2027: inscripción del 28/04/2026 al 07/06/2026 (posgrado) o 08/06/2026 (pregrado). Consulta la modalidad exacta.",
        "revision": "2 de diciembre de 2026"
    },
    "erasmus": {
        "institucion": "Comisión Europea — Erasmus+",
        "bases": "https://erasmus-plus.ec.europa.eu/es/opportunities/individuals/students",
        "postulacion": "https://erasmus-plus.ec.europa.eu/where-can-i-find-an-application-form",
        "consulta": "https://erasmus-plus.ec.europa.eu/about-erasmus/contacts",
        "alcance": "La movilidad se tramita mediante tu universidad; Erasmus Mundus, mediante cada consorcio. No hay un plazo único.",
        "guia": "https://erasmus-plus.ec.europa.eu/where-can-i-find-an-application-form",
        "revision": "2 de diciembre de 2026"
    },
    "alianza": {
        "institucion": "PRONABEC — Alianza del Pacífico",
        "bases": "https://www.pronabec.gob.pe/beca-alianza-del-pacifico/",
        "postulacion": "https://www.pronabec.gob.pe/beca-alianza-del-pacifico/",
        "consulta": "https://www.pronabec.gob.pe/beca-alianza-del-pacifico/",
        "guia": "https://www.pronabec.gob.pe/beca-alianza-del-pacifico/",
        "alcance": "Convocatoria del segundo semestre de 2026. Para peruanos, revisa la preselección de Pronabec y la aceptación de la institución receptora.",
        "revision": "2 de diciembre de 2026"
    },
    "carolina": {
        "institucion": "Fundación Carolina",
        "bases": "https://www.fundacioncarolina.es/convocatoria-de-becas-2026-2027/",
        "postulacion": "https://www.fundacioncarolina.es/formacion/como-solicitar-2/",
        "consulta": "https://www.fundacioncarolina.es/contacto/",
        "alcance": "Posgrado 2026–2027: 12/01 a 02/03/2026 (Escuela Complutense de Verano: 18/02). Doctorado y otras modalidades tienen plazos propios.",
        "guia": "https://www.fundacioncarolina.es/formacion/como-solicitar-2/",
        "revision": "2 de diciembre de 2026"
    },
    "canada": {
        "institucion": "Gobierno de Canadá",
        "bases": "https://www.educanada.ca/scholarships-bourses/can/institutions/elap-pfla.aspx?lang=eng",
        "postulacion": "https://www.educanada.ca/scholarships-bourses/can/institutions/elap-pfla.aspx?lang=eng",
        "consulta": "https://www.educanada.ca/scholarships-bourses/can/institutions/elap-pfla.aspx?lang=eng",
        "guia": "https://www.educanada.ca/scholarships-bourses/can/institutions/elap-pfla.aspx?lang=eng",
        "alcance": "Convocatoria institucional 2026-2027 cerrada. Los plazos internos de los estudiantes dependen de cada institución.",
        "revision": "2 de diciembre de 2026"
    },
    "talento-peru": {
        "institucion": "Pronabec",
        "bases": "https://www.pronabec.gob.pe/beca-18/",
        "postulacion": "https://www.pronabec.gob.pe/beca-18/",
        "consulta": "https://www.pronabec.gob.pe/beca-18/",
        "guia": "https://www.pronabec.gob.pe/beca-18/",
        "alcance": "Convocatoria 2027: cierre de inscripción para preselección el 18/10/2026. Las etapas siguientes tienen cronogramas propios.",
        "revision": "2 de diciembre de 2026"
    },
    "horizonte-escolar": {
        "institucion": "Pronabec e instituciones privadas",
        "bases": "https://www.pronabec.gob.pe/beca-peru/",
        "postulacion": "https://www.pronabec.gob.pe/beca-peru/",
        "consulta": "https://www.pronabec.gob.pe/beca-peru/",
        "guia": "https://www.pronabec.gob.pe/beca-peru/",
        "alcance": "Fechas del segundo momento de selección de 2026; no corresponden a una convocatoria futura.",
        "revision": "2 de diciembre de 2026"
    },
    "innovacion-salud": {
        "institucion": "Universidad de Alberta",
        "bases": "https://www.ualberta.ca/en/medicine/research/funding-grants-awards/awards/medical-science-graduate-program-scholarships.html",
        "postulacion": "https://www.ualberta.ca/en/medicine/research/funding-grants-awards/awards/medical-science-graduate-program-scholarships.html",
        "consulta": "https://www.ualberta.ca/en/medicine/research/funding-grants-awards/awards/medical-science-graduate-program-scholarships.html",
        "guia": "https://www.ualberta.ca/en/medicine/research/funding-grants-awards/awards/medical-science-graduate-program-scholarships.html",
        "alcance": "Fecha límite publicada para el ciclo anterior: 30/01/2026. Consulta al departamento para futuras convocatorias.",
        "revision": "2 de diciembre de 2026"
    },
    "creatividad-global": {
        "institucion": "Istituto Europeo di Design",
        "bases": "https://www.ied.es/becas/grado",
        "postulacion": "https://www.ied.es/becas/grado",
        "consulta": "https://www.ied.es/becas/grado",
        "guia": "https://www.ied.es/becas/grado",
        "alcance": "Fecha límite de participación del concurso 2027/2028: 03/12/2026. La admisión se confirma con IED.",
        "revision": "2 de diciembre de 2026"
    }
};

function estadoConvocatoriaDemo(info, hoy = new Date()) {
 const fecha = `${hoy.getFullYear()}-${String(hoy.getMonth()+1).padStart(2,'0')}-${String(hoy.getDate()).padStart(2,'0')}`;
 if (!info?.cierre) { const id = Object.keys(BECALIA_INFORMACION).find(k => BECALIA_INFORMACION[k] === info); return BECALIA_DATOS_FILTROS[id]?.estado === 'cerrada' ? 'Convocatoria cerrada (consultar nueva edición)' : 'Consultar cronograma oficial'; }
 if (fecha > info.cierre) return 'Convocatoria cerrada';
 if (info.apertura && fecha < info.apertura) return 'Próxima convocatoria';
 return 'Plazo publicado vigente';
}


// Orientación documental: referencias institucionales, no requisitos universales.
const BECALIA_GUIAS_DOCUMENTOS = {
    "mext": {
        "Formulario de solicitud": {
            "texto": "Descarga el formulario vigente de tu modalidad en la página de la Embajada. No reutilices formatos de otros años.",
            "url": "https://www.pe.emb-japan.go.jp/itpr_es/beca_pregrado_27.html",
            "etiqueta": "Instrucciones del programa"
        },
        "Certificados de estudios": {
            "texto": "Si estudiaste secundaria en Perú, solicita el certificado oficial a tu colegio. Para estudios superiores, pide el certificado a tu universidad. Comprueba las traducciones y formatos de la modalidad MEXT.",
            "url": "https://www.gob.pe/11745",
            "etiqueta": "Minedu · Certificado de educación básica"
        },
        "Historial de calificaciones": {
            "texto": "Pide a tu institución el historial completo de calificaciones y comprueba las exigencias de la guía MEXT.",
            "url": "https://www.pe.emb-japan.go.jp/itpr_es/beca_pregrado_27.html",
            "etiqueta": "Instrucciones del programa"
        },
        "Carta de recomendación": {
            "texto": "Utiliza el modelo y el firmante admitidos en la guía de tu modalidad.",
            "url": "https://www.pe.emb-japan.go.jp/itpr_es/beca_pregrado_27.html",
            "etiqueta": "Instrucciones del programa"
        },
        "Certificado médico": {
            "texto": "Descarga el formulario médico de la convocatoria y llévalo al profesional de salud cuando se exija.",
            "url": "https://www.pe.emb-japan.go.jp/itpr_es/beca_pregrado_27.html",
            "etiqueta": "Instrucciones del programa"
        },
        "Documentación de idioma": {
            "texto": "Revisa los exámenes y certificados admitidos para tu modalidad; no contrates una prueba sin comprobar las bases.",
            "url": "https://www.pe.emb-japan.go.jp/itpr_es/beca_pregrado_27.html",
            "etiqueta": "Instrucciones del programa"
        }
    },
    "erasmus": {
        "Pasaporte": {
            "texto": "Si eres mayor de edad, consulta los requisitos y solicita una cita para emitir tu pasaporte electrónico peruano. Si eres menor, consulta el procedimiento correspondiente en Migraciones.",
            "url": "https://www.gob.pe/174",
            "etiqueta": "Migraciones · Pasaporte para mayores de edad"
        },
        "Historial académico": {
            "texto": "Solicita a tu universidad el historial de notas y verifica si el consorcio exige traducción.",
            "url": "https://erasmus-plus.ec.europa.eu/where-can-i-find-an-application-form",
            "etiqueta": "Instrucciones del programa"
        },
        "Currículum vitae": {
            "texto": "Organiza tu formación, experiencia, idiomas y habilidades. Puedes crear un CV con Europass como herramienta de apoyo; utiliza otro formato si el programa lo exige.",
            "url": "https://europass.europa.eu/es/create-europass-cv?lang=en",
            "etiqueta": "Europass · Crear un CV"
        },
        "Carta de motivación": {
            "texto": "Explica por qué elegiste el programa, cómo encaja con tu formación y qué objetivos académicos persigues. Adapta la extensión y el idioma a las bases.",
            "url": "https://erasmus-plus.ec.europa.eu/where-can-i-find-an-application-form",
            "etiqueta": "Instrucciones del programa"
        },
        "Certificado de idioma": {
            "texto": "Comprueba el idioma de enseñanza, nivel y certificados aceptados por la universidad receptora.",
            "url": "https://erasmus-plus.ec.europa.eu/where-can-i-find-an-application-form",
            "etiqueta": "Instrucciones del programa"
        },
        "Cartas de recomendación": {
            "texto": "Solicita las referencias solo si el programa las pide; confirma número, formato y entrega.",
            "url": "https://erasmus-plus.ec.europa.eu/where-can-i-find-an-application-form",
            "etiqueta": "Instrucciones del programa"
        }
    },
    "alianza": {
        "Documento de identidad": {
            "texto": "Comprueba la vigencia de tu DNI y los documentos de viaje que indiquen las bases.",
            "url": "https://www.gob.pe/reniec",
            "etiqueta": "RENIEC · DNI"
        },
        "Constancia de matrícula": {
            "texto": "Solicita una constancia vigente a tu institución de origen.",
            "url": "https://www.pronabec.gob.pe/beca-alianza-del-pacifico/",
            "etiqueta": "Instrucciones del programa"
        },
        "Historial de notas": {
            "texto": "Pide el historial y la acreditación del avance curricular o promedio que corresponda al destino.",
            "url": "https://www.pronabec.gob.pe/beca-alianza-del-pacifico/",
            "etiqueta": "Instrucciones del programa"
        },
        "Carta de aceptación": {
            "texto": "Contacta a una institución receptora elegible y solicita su aceptación definitiva.",
            "url": "https://www.pronabec.gob.pe/beca-alianza-del-pacifico/",
            "etiqueta": "Instrucciones del programa"
        },
        "Carta de recomendación": {
            "texto": "Solicita la recomendación académica a tu institución de origen según las bases.",
            "url": "https://www.pronabec.gob.pe/beca-alianza-del-pacifico/",
            "etiqueta": "Instrucciones del programa"
        },
        "Carta de motivos": {
            "texto": "Redacta los motivos y objetivos de tu intercambio según las instrucciones del concurso.",
            "url": "https://www.pronabec.gob.pe/beca-alianza-del-pacifico/",
            "etiqueta": "Instrucciones del programa"
        },
        "Permiso y convalidación de la institución de origen": {
            "texto": "Coordina con tu institución el permiso de ausencia y la convalidación de estudios.",
            "url": "https://www.pronabec.gob.pe/beca-alianza-del-pacifico/",
            "etiqueta": "Instrucciones del programa"
        }
    },
    "canada": {
        "Declaración de privacidad firmada (PNS)": {
            "texto": "Revisa el apartado de documentos de EduCanada y solicita a tu institución la declaración de privacidad que corresponda.",
            "url": "https://www.educanada.ca/scholarships-bourses/can/institutions/elap-pfla.aspx?lang=eng",
            "etiqueta": "Instrucciones del programa"
        },
        "Documentos adicionales solicitados por la institución": {
            "texto": "Contacta a la oficina internacional de tu universidad. La institución canadiense selecciona y presenta la solicitud; confirma sus documentos internos.",
            "url": "https://www.educanada.ca/scholarships-bourses/can/institutions/elap-pfla.aspx?lang=eng",
            "etiqueta": "Instrucciones del programa"
        }
    },
    "carolina": {
        "Documento de identidad": {
            "texto": "Verifica qué documento identificativo solicita tu programa y que esté vigente.",
            "url": "https://www.gob.pe/reniec",
            "etiqueta": "RENIEC · DNI"
        },
        "Título universitario": {
            "texto": "Solicita a tu universidad el título o acreditación de grado que admita el programa.",
            "url": "https://www.fundacioncarolina.es/formacion/como-solicitar-2/",
            "etiqueta": "Instrucciones del programa"
        },
        "Historial académico": {
            "texto": "Solicita tus notas y revisa si el programa exige equivalencia de nota media.",
            "url": "https://www.fundacioncarolina.es/formacion/como-solicitar-2/",
            "etiqueta": "Instrucciones del programa"
        },
        "Currículum vitae": {
            "texto": "Organiza tu formación, experiencia, idiomas y habilidades. Puedes crear un CV con Europass como herramienta de apoyo; utiliza otro formato si el programa lo exige.",
            "url": "https://europass.europa.eu/es/create-europass-cv?lang=en",
            "etiqueta": "Europass · Crear un CV"
        },
        "Documentos del programa seleccionado": {
            "texto": "Consulta la ficha del posgrado y reúne únicamente los documentos requeridos en cada etapa.",
            "url": "https://www.fundacioncarolina.es/formacion/como-solicitar-2/",
            "etiqueta": "Instrucciones del programa"
        }
    },
    "talento-peru": {
        "DNI": {
            "texto": "Comprueba la vigencia de tu DNI; consulta RENIEC si necesitas actualizarlo.",
            "url": "https://www.gob.pe/reniec",
            "etiqueta": "RENIEC · DNI"
        },
        "Información académica de secundaria": {
            "texto": "Solicita tu certificado de secundaria al colegio o UGEL si corresponde. Confirma qué datos valida Pronabec automáticamente.",
            "url": "https://www.gob.pe/11745",
            "etiqueta": "Minedu · Certificado de estudios"
        },
        "Formatos y documentos exigidos por la modalidad": {
            "texto": "Revisa las bases y modificaciones de Beca 18 para tu modalidad; utiliza los formatos oficiales y confirma los documentos de cada etapa.",
            "url": "https://www.pronabec.gob.pe/beca-18/",
            "etiqueta": "Instrucciones del programa"
        }
    },
    "horizonte-escolar": {
        "DNI": {
            "texto": "Comprueba la vigencia de tu DNI.",
            "url": "https://www.gob.pe/reniec",
            "etiqueta": "RENIEC · DNI"
        },
        "Acreditación de estudios secundarios": {
            "texto": "Solicita el certificado oficial de secundaria al colegio o UGEL si corresponde.",
            "url": "https://www.gob.pe/11745",
            "etiqueta": "Minedu · Certificado de estudios"
        },
        "Constancia de admisión": {
            "texto": "Solicita la constancia de ingreso a la institución elegible y comprueba las condiciones de la vacante.",
            "url": "https://www.pronabec.gob.pe/beca-peru/",
            "etiqueta": "Instrucciones del programa"
        },
        "Formatos y declaraciones juradas": {
            "texto": "Completa los formatos del módulo de postulación según las bases vigentes de Beca Perú.",
            "url": "https://www.pronabec.gob.pe/beca-peru/",
            "etiqueta": "Instrucciones del programa"
        }
    },
    "innovacion-salud": {
        "Formulario vigente firmado": {
            "texto": "Descarga el formulario vigente de la página de la beca y reúne las firmas solicitadas.",
            "url": "https://www.ualberta.ca/en/medicine/research/funding-grants-awards/awards/medical-science-graduate-program-scholarships.html",
            "etiqueta": "Instrucciones del programa"
        },
        "Historial académico actualizado": {
            "texto": "Solicita a cada institución tu historial completo, incluido pregrado. Consulta las instrucciones generales de Alberta sobre documentos internacionales y traducciones; para la beca sigue además sus bases.",
            "url": "https://www.ualberta.ca/en/graduate-studies/admissions-programs/apply/international-academic-requirements/application-documents.html",
            "etiqueta": "Universidad de Alberta · Documentos académicos internacionales"
        },
        "Carta de referencia académica": {
            "texto": "Solicita la referencia siguiendo el formato y procedimiento del concurso.",
            "url": "https://www.ualberta.ca/en/medicine/research/funding-grants-awards/awards/medical-science-graduate-program-scholarships.html",
            "etiqueta": "Instrucciones del programa"
        },
        "Hoja de financiamiento preparada por el departamento": {
            "texto": "Coordina con el departamento la hoja de financiación; consulta el apartado de envío de la solicitud.",
            "url": "https://www.ualberta.ca/en/medicine/research/funding-grants-awards/awards/medical-science-graduate-program-scholarships.html",
            "etiqueta": "Instrucciones del programa"
        }
    },
    "creatividad-global": {
        "Formulario de inscripción": {
            "texto": "Abre las bases del concurso, selecciona la convocatoria y el programa de grado; completa los datos del formulario y conserva la confirmación de envío.",
            "url": "https://www.ied.es/becas/grado",
            "etiqueta": "Instrucciones del programa"
        },
        "Portafolio o proyecto creativo": {
            "texto": "Lee el brief de la edición elegida, identifica tema, formato, extensión y plazo; prepara tu propuesta y comprueba esos criterios antes de enviarla.",
            "url": "https://www.ied.es/becas/grado",
            "etiqueta": "Instrucciones del programa"
        },
        "Acreditación de bachillerato o equivalente": {
            "texto": "Solicita tu certificado de secundaria y confirma con IED si debes homologar tus estudios al Bachillerato español. Si corresponde, revisa el procedimiento y reúne los documentos exigidos antes de iniciar el trámite.",
            "url": "https://www.educacionfpydeportes.gob.es/servicios-al-ciudadano/catalogo/general/05/051270/ficha/051270.html",
            "etiqueta": "Ministerio de Educación de España · Homologación de estudios"
        },
        "Documentación de idioma según las bases": {
            "texto": "Identifica el idioma de enseñanza del grado y pregunta a Admisiones de IED qué nivel y acreditación acepta. No pagues por un examen hasta confirmar que lo requiere.",
            "url": "https://www.ied.es/becas/grado",
            "etiqueta": "Instrucciones del programa"
        }
    }
};
function guiaDocumentalOficial(id, nombre) {
 const fuente = BECALIA_FUENTES[id];
 return BECALIA_GUIAS_DOCUMENTOS[id]?.[nombre] || {texto: "Consulta las condiciones y documentos de la modalidad en las bases institucionales.", url: fuente.guia, etiqueta: "Consultar instrucciones del programa"};
}

// Agrupa referencias compartidas y conserva enlaces específicos junto a su documento.
function organizarGuiasDocumentales(id, nombres) {
 const fuente = BECALIA_FUENTES[id];
 const registros = nombres.map(nombre => ({nombre, ...guiaDocumentalOficial(id, nombre)}));
 const generales = new Set([fuente.bases, fuente.guia, fuente.postulacion, fuente.consulta]);
 const conteo = new Map();
 registros.forEach(r => conteo.set(r.url, (conteo.get(r.url) || 0) + 1));
 const compartidas = new Map();
 registros.forEach(r => {
   if (generales.has(r.url) || conteo.get(r.url) > 1) {
     if (!compartidas.has(r.url)) compartidas.set(r.url, {url:r.url, etiqueta: generales.has(r.url) ? "Bases e instrucciones de la convocatoria" : r.etiqueta, documentos:[]});
     compartidas.get(r.url).documentos.push(r.nombre);
     r.compartida = true;
   }
 });
 if (!compartidas.has(fuente.bases) && !registros.some(r => r.url === fuente.bases)) compartidas.set(fuente.bases, {url:fuente.bases, etiqueta:"Bases y condiciones de la beca", documentos:[]});
 return {registros, compartidas:[...compartidas.values()]};
}


// Cobertura por concepto: revisión de fuentes institucionales, 02/12/2026.
const BECALIA_COBERTURA = {
  "mext": {
    "conceptos": {
      "Matrícula": {
        "estado": "Exonerado",
        "detalle": "Tasas académicas de la modalidad MEXT.",
        "clase": "positivo"
      },
      "Alojamiento": {
        "estado": "Gasto del estipendio",
        "detalle": "La vivienda se paga con la asignación; no se garantiza alojamiento gratuito.",
        "clase": "financiable"
      },
      "Manutención": {
        "estado": "Asignación mensual",
        "detalle": "Estipendio para la estancia; importe según modalidad.",
        "clase": "financiable"
      },
      "Pasajes": {
        "estado": "Cubierto con condiciones",
        "detalle": "Vuelo de ida y retorno según las reglas MEXT.",
        "clase": "condicion"
      },
      "Seguro médico": {
        "estado": "Sin cobertura separada confirmada",
        "detalle": "Comprueba el seguro y los gastos médicos con la universidad.",
        "clase": "neutro"
      }
    },
    "gastos": "Prepara un presupuesto para vivienda, seguro, traslados locales y gastos de instalación no cubiertos por las reglas de viaje.",
    "fuente": "https://www.pe.emb-japan.go.jp/itpr_es/11_000001_02771.html"
  },
  "erasmus": {
    "conceptos": {
      "Matrícula": {
        "estado": "Según programa",
        "detalle": "Movilidad: exención de tasas académicas en la institución receptora; máster conjunto: condiciones del consorcio.",
        "clase": "condicion"
      },
      "Alojamiento": {
        "estado": "Ayuda variable",
        "detalle": "La subvención de movilidad contribuye a los gastos de estancia, sin garantizar alquiler completo.",
        "clase": "condicion"
      },
      "Manutención": {
        "estado": "Ayuda variable",
        "detalle": "Aporte a gastos diarios; existen movilidades sin subvención.",
        "clase": "condicion"
      },
      "Pasajes": {
        "estado": "Ayuda variable",
        "detalle": "Aporte al viaje según reglas del proyecto y distancia.",
        "clase": "condicion"
      },
      "Seguro médico": {
        "estado": "Sin cobertura separada confirmada",
        "detalle": "Confirma el seguro exigido y quién lo paga en tu acuerdo de movilidad.",
        "clase": "neutro"
      }
    },
    "gastos": "La diferencia entre la ayuda concedida y los gastos reales de viaje, vivienda y manutención puede quedar a tu cargo.",
    "fuente": "https://erasmus-plus.ec.europa.eu/opportunities/individuals/students/studying-abroad"
  },
  "alianza": {
    "conceptos": {
      "Matrícula": {
        "estado": "Según destino",
        "detalle": "Confirma exención de tasas con la institución receptora y el convenio.",
        "clase": "condicion"
      },
      "Alojamiento": {
        "estado": "Según destino",
        "detalle": "Comprueba si el apoyo de estancia incluye vivienda o si debes pagarla con la asignación.",
        "clase": "condicion"
      },
      "Manutención": {
        "estado": "Apoyo publicado",
        "detalle": "Alimentación y movilidad local figuran entre los beneficios de la convocatoria 2026; condiciones según destino.",
        "clase": "condicion"
      },
      "Pasajes": {
        "estado": "Apoyo publicado",
        "detalle": "Transporte internacional e interprovincial sujeto a bases y destino.",
        "clase": "condicion"
      },
      "Seguro médico": {
        "estado": "Apoyo publicado",
        "detalle": "Seguro médico contemplado; revisa alcance y condiciones del país receptor.",
        "clase": "condicion"
      }
    },
    "gastos": "Los importes, condiciones de vivienda y gastos adicionales varían por país receptor; revisa las bases de tu destino.",
    "fuente": "https://www.pronabec.gob.pe/beca-alianza-del-pacifico/"
  },
  "canada": {
    "conceptos": {
      "Matrícula": {
        "estado": "Exonerado en destino",
        "detalle": "La institución canadiense debe eximir la matrícula; sigue pagando la de origen.",
        "clase": "positivo"
      },
      "Alojamiento": {
        "estado": "Gasto financiable",
        "detalle": "Vivienda dentro de los gastos de estancia admisibles y del presupuesto total.",
        "clase": "financiable"
      },
      "Manutención": {
        "estado": "Gasto financiable",
        "detalle": "Gastos de vida admisibles; CAD 8,600 por 4 meses o CAD 12,400 por 5–6 meses de posgrado para el conjunto de gastos.",
        "clase": "financiable"
      },
      "Pasajes": {
        "estado": "Gasto financiable",
        "detalle": "Transporte aéreo dentro de la asignación total.",
        "clase": "financiable"
      },
      "Seguro médico": {
        "estado": "Gasto financiable",
        "detalle": "Seguro de salud dentro de la asignación total.",
        "clase": "financiable"
      }
    },
    "gastos": "La matrícula de origen sigue a tu cargo. Presupuesta los gastos que excedan la asignación y los conceptos no elegibles; visado o permiso puede financiarse conforme a las reglas.",
    "fuente": "https://www.educanada.ca/scholarships-bourses/news-nouvelles/2026/2026-01-22.aspx?lang=eng"
  },
  "carolina": {
    "conceptos": {
      "Matrícula": {
        "estado": "Según programa",
        "detalle": "Cada ficha fija el porcentaje o importe de matrícula; hay ayudas parciales y completas.",
        "clase": "condicion"
      },
      "Alojamiento": {
        "estado": "Según programa",
        "detalle": "Algunas fichas incluyen asignación conjunta de vivienda y manutención.",
        "clase": "condicion"
      },
      "Manutención": {
        "estado": "Según programa",
        "detalle": "Algunos másteres publican una ayuda mensual; no es uniforme.",
        "clase": "condicion"
      },
      "Pasajes": {
        "estado": "Según programa",
        "detalle": "Comprueba si la ficha del máster incluye transporte internacional.",
        "clase": "condicion"
      },
      "Seguro médico": {
        "estado": "Según programa",
        "detalle": "Algunas fichas incluyen seguro médico no farmacéutico.",
        "clase": "condicion"
      }
    },
    "gastos": "Ejemplo publicado: Máster en Cooperación Internacional y Políticas de Desarrollo, ficha 6566: 100 % de la matrícula publicada (757,20 EUR), 900 EUR mensuales para alojamiento y manutención y seguro médico no farmacéutico. No se generaliza a otros másteres.",
    "fuente": "https://gestion.fundacioncarolina.es/programas/6566"
  },
  "talento-peru": {
    "conceptos": {
      "Matrícula": {
        "estado": "Cubierto",
        "detalle": "Matrícula y pensión según bases de Beca 18-2027.",
        "clase": "positivo"
      },
      "Alojamiento": {
        "estado": "Condicionado",
        "detalle": "Modalidad Ordinaria; modalidades especiales si acreditan pobreza o pobreza extrema, según bases.",
        "clase": "condicion"
      },
      "Manutención": {
        "estado": "Condicionado",
        "detalle": "Alimentación y movilidad local bajo las condiciones socioeconómicas de la convocatoria 2027.",
        "clase": "condicion"
      },
      "Pasajes": {
        "estado": "Condicionado",
        "detalle": "Transporte interprovincial según corresponda y bajo las condiciones de la convocatoria.",
        "clase": "condicion"
      },
      "Seguro médico": {
        "estado": "Sin cobertura separada confirmada",
        "detalle": "El listado público de beneficios 2027 no detalla una partida de seguro médico.",
        "clase": "neutro"
      }
    },
    "gastos": "Los beneficios no académicos y el inglés están sujetos a modalidad y condiciones socioeconómicas; revisa gastos fuera de los conceptos autorizados.",
    "fuente": "https://www.pronabec.gob.pe/beca-18/"
  },
  "horizonte-escolar": {
    "conceptos": {
      "Matrícula": {
        "estado": "Según vacante",
        "detalle": "La institución donante fija el porcentaje o importe de matrícula y enseñanza.",
        "clase": "condicion"
      },
      "Alojamiento": {
        "estado": "Según vacante",
        "detalle": "No es una prestación universal de Beca Perú; verifica la oferta elegida.",
        "clase": "condicion"
      },
      "Manutención": {
        "estado": "Según vacante",
        "detalle": "No hay asignación de manutención garantizada para todas las vacantes.",
        "clase": "condicion"
      },
      "Pasajes": {
        "estado": "Según vacante",
        "detalle": "El transporte solo se considera si la oferta lo contempla.",
        "clase": "condicion"
      },
      "Seguro médico": {
        "estado": "Según vacante",
        "detalle": "Verifica si el seguro figura entre los conceptos donados.",
        "clase": "condicion"
      }
    },
    "gastos": "Los gastos que no figuren en la oferta de la institución quedan a cargo del estudiante. Busca el documento de oferta de tu sede y carrera en Pronabec.",
    "fuente": "https://www.pronabec.gob.pe/beca-peru/"
  },
  "innovacion-salud": {
    "conceptos": {
      "Matrícula": {
        "estado": "Sin exención garantizada",
        "detalle": "El premio es una contribución al estipendio, no una exoneración de matrícula.",
        "clase": "neutro"
      },
      "Alojamiento": {
        "estado": "Gasto del estipendio",
        "detalle": "No ofrece vivienda gratuita como beneficio separado.",
        "clase": "financiable"
      },
      "Manutención": {
        "estado": "Aporte al estipendio",
        "detalle": "CAD 6,500 como contribución al financiamiento del estudiante, no una beca integral.",
        "clase": "financiable"
      },
      "Pasajes": {
        "estado": "Sin partida específica",
        "detalle": "El premio no anuncia una asignación independiente de vuelos.",
        "clase": "neutro"
      },
      "Seguro médico": {
        "estado": "Sin partida específica",
        "detalle": "El premio no anuncia una asignación independiente de seguro.",
        "clase": "neutro"
      }
    },
    "gastos": "Calcula matrícula, vivienda, seguro y viaje con el financiamiento total confirmado por tu departamento; no presupongas que CAD 6,500 cubre todo.",
    "fuente": "https://www.ualberta.ca/en/medicine/research/funding-grants-awards/awards/medical-science-graduate-program-scholarships.html"
  },
  "creatividad-global": {
    "conceptos": {
      "Matrícula": {
        "estado": "Descuento parcial",
        "detalle": "Hasta el 50 % de la tasa del curso 2027/2028; no equivale al 50 % de todos los gastos.",
        "clase": "condicion"
      },
      "Alojamiento": {
        "estado": "Sin ayuda anunciada",
        "detalle": "La oferta publicada es un descuento del curso, no una ayuda de alojamiento.",
        "clase": "neutro"
      },
      "Manutención": {
        "estado": "Sin ayuda anunciada",
        "detalle": "No se anuncia una asignación de manutención.",
        "clase": "neutro"
      },
      "Pasajes": {
        "estado": "Sin ayuda anunciada",
        "detalle": "No se anuncia una ayuda de vuelos.",
        "clase": "neutro"
      },
      "Seguro médico": {
        "estado": "Sin ayuda anunciada",
        "detalle": "No se anuncia una ayuda independiente de seguro médico.",
        "clase": "neutro"
      }
    },
    "gastos": "Reserva presupuesto para el saldo de la tasa del curso, vivienda, alimentación, viaje, seguro y trámites; confirma otros cargos en las bases.",
    "fuente": "https://www.ied.es/becas/grado"
  }
};

// El filtro reúne apoyos publicados (también los condicionados o parciales),
// nunca conceptos sin partida confirmada. Las fichas explican sus condiciones.
const BECALIA_APOYOS_PUBLICADOS = {"mext": ["Matrícula", "Manutención", "Pasajes"], "erasmus": ["Matrícula", "Alojamiento", "Manutención", "Pasajes"], "alianza": ["Manutención", "Pasajes", "Seguro médico"], "canada": ["Matrícula", "Alojamiento", "Manutención", "Pasajes", "Seguro médico"], "carolina": ["Matrícula", "Alojamiento", "Manutención", "Pasajes", "Seguro médico"], "talento-peru": ["Matrícula", "Alojamiento", "Manutención", "Pasajes"], "horizonte-escolar": ["Matrícula"], "innovacion-salud": ["Manutención"], "creatividad-global": ["Matrícula"]};
for (const beca of [...BECALIA_BECAS, ...BECALIA_EXPLORAR_EXTRA]) {
 const apoyos = BECALIA_APOYOS_PUBLICADOS[beca.id];
 beca.apoyos = [...apoyos];
 BECALIA_DATOS_FILTROS[beca.id].apoyos = [...apoyos];
 BECALIA_INFORMACION[beca.id].beneficios = [...apoyos];
}
BECALIA_INFORMACION.alianza.destacado = "La convocatoria 2026 contempla alimentación, movilidad, transporte y seguro médico; las condiciones dependen del destino.";
BECALIA_INFORMACION.carolina.destacado = "Los importes y conceptos de cobertura dependen de la ficha de cada máster; consulta el ejemplo y la fuente oficial en Beneficios.";

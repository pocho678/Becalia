# Becalia · Plataforma web

Plataforma web responsive de **Becalia**, una solución orientada a estudiantes de secundaria y universitarios que buscan becas nacionales e internacionales, necesitan comprender sus requisitos y desean organizar sus postulaciones.

Proyecto de **Corporaciones TropiAcme** · HCI for UX Design (1ASI0784) · UPC · Ciclo 2026-2.

- **Sitio publicado:** https://pocho678.github.io/Becalia/
- **Repositorio:** https://github.com/pocho678/Becalia
- **Tecnologías:** HTML5 semántico, CSS3 (variables, Flexbox, Grid y media queries), JavaScript sin frameworks, localStorage y sessionStorage. El catálogo reúne nueve programas reales con información resumida y referencias institucionales.

## Estructura

```text
Becalia/
├── index.html                     Página principal
├── assets/
│   └── images/                    Fotografías, banners, iconos y mascota (23 recursos)
├── css/
│   ├── avisos.css                 Estilos de avisos y sus estados.
│   ├── calendario-pagina.css      Estilos de calendario y eventos.
│   ├── comparar.css               Estilos de selectores y tabla de comparación.
│   ├── cuenta.css                 Estilos de acceso y registro.
│   ├── detalle.css                Estilos de fichas y pestañas de becas.
│   ├── guardadas.css              Estilos de tarjetas de favoritos.
│   ├── imagenes-responsive.css    Encuadre y distribución de imágenes y portadas.
│   ├── preparacion.css            Estilos de planes, estados y progreso.
│   ├── responsive.css             Adaptación general a distintos tamaños de pantalla.
│   └── styles.css                 Estilos generales, variables de color y componentes compartidos.
├── js/
│   ├── almacenamiento.js          Separación del almacenamiento personal por cuenta.
│   ├── auth.js                    Registro local, validación de credenciales e inicio de sesión.
│   ├── avisos.js                  Generación y gestión de avisos internos.
│   ├── becas.js                   Generación dinámica de tarjetas en Inicio.
│   ├── calendario.js              Fechas de becas guardadas, actividades y recordatorios.
│   ├── comparar.js                Selección y comparación dinámica de becas.
│   ├── data.js                    Catálogo de becas, requisitos, cobertura, fechas y fuentes institucionales.
│   ├── detalle.js                 Fichas, pestañas, glosario contextual y checklist documental.
│   ├── filtros.js                 Búsqueda, filtros, ordenamiento y paginación.
│   ├── guardadas-pagina.js        Consulta de favoritos y gestión de notas personales múltiples.
│   ├── guardadas.js               Gestión y persistencia de favoritos.
│   ├── main.js                    Navegación, búsqueda general y sesión activa.
│   └── preparacion.js             Preparación documental, progreso y seguimiento de postulaciones.
├── pages/
│   ├── avisos.html                Avisos internos y recordatorios.
│   ├── calendario.html            Calendario y actividades personales.
│   ├── comparar.html              Selección y comparación de oportunidades.
│   ├── cuenta.html                Formularios de inicio de sesión y registro.
│   ├── detalle.html               Ficha de beca: requisitos, beneficios, gastos, documentos y fechas.
│   ├── explorar.html              Catálogo, filtros, ordenamiento y paginación.
│   ├── guardadas.html             Consulta y organización de oportunidades favoritas.
│   └── preparacion.html           Seguimiento personal de postulaciones y requisitos.
└── README.md                      Documentación del proyecto
```

## Guía de estilos aplicada

| Elemento | Valor |
|---|---|
| Fondo | Crema `#FFF4E8` |
| Estructura y navegación | Azul `#5979CB` |
| Tarjetas | Blanco cálido `#FFFDF8` |
| Acciones principales | Rosa coral `#E93D6C` |
| Azul secundario | `#4F67C5` |
| Texto | `#4E2333` · secundario `#87636F` |
| Tipografía | Nunito, pesos 400, 600, 700, 800 y 900 |
| Iconografía | Símbolos y recursos gráficos propios de Becalia |
| Componentes | Tarjetas, botones redondeados, banners, filtros y barras de progreso |

## Historias de usuario implementadas (48)

| Sección | HU |
|---|---|
| Explorar | HU-01 a HU-12 |
| Detalle | HU-13 a HU-24 |
| Comparar | HU-25 a HU-30 |
| Guardadas | HU-31 a HU-36 |
| Mi preparación | HU-37, HU-41, HU-42 |
| Calendario | HU-38, HU-39, HU-40, HU-43, HU-44 |
| Avisos | HU-45 |
| Seguimiento de postulaciones | HU-46, HU-47, HU-48 |

Las 48 historias de usuario del Product Backlog tienen funcionalidades asociadas en la plataforma. La tabla documenta su trazabilidad; los resultados de las pruebas de aceptación se registran por separado en el Capítulo VI del informe.

**Funcionalidad adicional:** registro e inicio de sesión de múltiples cuentas locales, con almacenamiento independiente de favoritos, notas, documentos, actividades, recordatorios, avisos y postulaciones por usuario.

## Catálogo y fuentes oficiales

| Programa | Fuente institucional |
|---|---|
| Beca MEXT | [Embajada de Japón en Perú](https://www.pe.emb-japan.go.jp/itpr_es/becas.html) |
| Erasmus+ | [Comisión Europea](https://erasmus-plus.ec.europa.eu/es/opportunities/individuals/students) |
| Beca Alianza del Pacífico | [Pronabec](https://www.pronabec.gob.pe/beca-alianza-del-pacifico/) |
| Emerging Leaders in the Americas Program (ELAP) | [EduCanada](https://www.educanada.ca/scholarships-bourses/can/institutions/elap-pfla.aspx?lang=eng) |
| Fundación Carolina | [Fundación Carolina](https://www.fundacioncarolina.es/convocatoria-de-becas-2026-2027/) |
| Beca 18 | [Pronabec](https://www.pronabec.gob.pe/beca-18/) |
| Beca Perú | [Pronabec](https://www.pronabec.gob.pe/beca-peru/) |
| Medical Science Graduate Program Scholarship | [Universidad de Alberta](https://www.ualberta.ca/en/medicine/research/funding-grants-awards/awards/medical-science-graduate-program-scholarships.html) |
| Becas de Grado IED | [IED España](https://www.ied.es/becas/grado) |

Las fichas incluyen requisitos, explicaciones contextuales, orientación documental, beneficios, gastos y fechas registradas. La comparación distingue entre exoneraciones, descuentos, gastos financiables, ayudas condicionadas y conceptos sin cobertura confirmada. Las referencias documentales compartidas se presentan agrupadas para evitar duplicaciones. Las condiciones y fechas dependen de cada convocatoria; consulta las bases oficiales antes de postular. Becalia no realiza postulaciones oficiales.

## Accesibilidad

Se incorporan elementos HTML semánticos, etiquetas de formularios, textos alternativos, atributos ARIA, regiones `aria-live`, foco visible y reglas `prefers-reduced-motion`. El diseño responsive se adapta a computadoras y dispositivos móviles. La conformidad completa con WCAG requiere evaluación específica.

## Cómo verlo en local

Abre la carpeta del proyecto en Visual Studio Code y ejecuta `index.html` con Live Server. También puedes iniciar un servidor local desde la carpeta que contiene `index.html`:

```bash
python -m http.server 8000
```

Accede a http://localhost:8000/ o utiliza el sitio publicado mediante HTTPS. Puedes crear una cuenta de prueba o ingresar con la cuenta demostrativa `estudiante@becalia.com` y contraseña `Becalia123`.

**Alcance académico:** el registro utiliza Web Crypto y requiere un contexto seguro. Las cuentas y los datos se almacenan en el navegador, sin servidor ni sincronización entre dispositivos. Los recordatorios son internos a Becalia. No se deben utilizar contraseñas reales ni información sensible.

## Integrantes

- Aguilar Carmona, Kiara Yamilet
- Cordova Paucarchuco, Bayronjoel Piero
- Espino Melendez, Fabian Rodrigo
- Garcia Gastañaga, Jimena Alexa
- Llamo Taipe, York Edwin
- Tello Vela, Mildred Jossie

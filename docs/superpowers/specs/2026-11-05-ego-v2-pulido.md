> Histórico: este documento conserva un plan o diseño anterior. El estado y la hoja de ruta vigentes están en [docs/CODEBASE-MAP.md](../../CODEBASE-MAP.md).

# EGO v2 — dirección y alcance del pulido

Fecha: 5 de noviembre de 2026. Estado: aprobado por el propietario para ejecución local.
Fuente: decisiones del propietario en este chat, capturas, retrato adjunto y código actual.
Modo Impeccable: Experience. Refinamiento de la identidad editorial existente.

## Dirección

Conservar porcelana, verde petróleo, Space Grotesk/Geist, bento y composición editorial.
La identidad personal y los proyectos reales llevan el peso visual. Más escala y aire
con contenido útil; evitar alturas vacías, scroll forzado y una nueva estética de escritorio.

## Hero y copy propuesto

- H1: Alejandro Olivares Escapa. El nombre sustituye al eslogan como protagonista.
- Título ES: «Ingeniero de software · Desarrollo móvil y web · Sistemas e integraciones».
- Título EN: «Software Engineer · Mobile & Web Development · Systems & Integrations».
- Presentación ES: «Desarrollo y mantengo software, con foco en aplicaciones móviles y web, sistemas e integraciones. Convierto necesidades concretas en soluciones útiles y mantenibles».
- Presentación EN: «I develop and maintain software, focusing on mobile and web applications, systems, and integrations. I turn practical needs into useful, maintainable solutions».
- Acciones: Ver proyectos / Contactar y Explore projects / Get in touch.
- Retrato aprobado: `C:/Users/alejandrolivares/Downloads/Retrato low poly con órbitas verdes.png`.
- Usar la imagen completa, sin cortar mano o cabeza. Ya contiene órbitas y textura:
  retirar el átomo CSS actual y no dibujar otras órbitas encima. Sin máscara circular adicional.
- Escritorio: composición texto/retrato aproximadamente 52/48; móvil: nombre, título,
  presentación, acciones y retrato. Tamaños fluidos, sin forzar la primera pantalla en móviles bajos.
- Preparar WebP/AVIF responsivos desde el original aprobado. Reservar dimensiones.
  Retrato principal con carga inmediata; no hacer lazy loading de la imagen LCP.

## Proyectos

- Mantener el lenguaje bento. Portadas: captura, vídeo con poster, logo o imagen representativa aprobados.
- Home: tres destacados (GameVision, MatchVision, BD Películas), bento de seis columnas,
  primera tarjeta cuatro columnas, segunda dos, tercera seis con composición horizontal
  en escritorio. Una columna en móvil. El archivo conserva los cinco casos.
- Etiquetas de plataforma con texto: GameVision Android, MatchVision iOS, BD Películas Web,
  Casa Húmedo Web, Sync App Android. Web en BD describe su panel estático ya aprobado.
- No modificar IDs, rutas o categoría académica/personal. Sync continúa en desarrollo.
- La autoría de los cinco casos está confirmada por el propietario el 5-11-2026:
  ES «Proyecto desarrollado por mí». EN «Project developed by me».
  No atribuir estos proyectos a empleadores ni añadir métricas o fechas.

## Detalles

Conservar la disposición aprobada: cabecera y resumen, medio a la izquierda,
descripción/autoría/chips/acción a la derecha; una columna en móvil.
Todos comparten ancho, espaciado, marco multimedia 16:10 y orden de bloques.
La página puede crecer con el texto; no igualar alturas ocultando o truncando contenido.
Vídeo con controles, poster y sin reproducción automática. El medio no cambia la geometría al cargar.
Sin medio aprobado: conservar ilustración abstracta como fallback, nunca simular una captura.
Todos tienen una acción válida: repositorio público verificado cuando existe; en otro caso
«Consultar proyecto» / «Ask about this project», mailto con asunto del proyecto.
Descripción específica y tecnologías de Casa Húmedo siguen pendientes: no rellenarlas con suposiciones.

## Herramientas

H2 ES «Herramientas», EN «Tools». Cuatro grupos de capacidades: Móvil, Web, Datos,
IA aplicada. Cada grupo tiene una frase breve y tecnologías aprobadas con nombre e icono.
Eliminar separadores horizontales del bloque y la etiqueta redundante «Cómo trabajo».
SVG locales generados únicamente para tecnologías usadas, a partir de simple-icons instalado;
no importar su catálogo al bundle. Lucide para conceptos sin marca (por ejemplo, integraciones).
Iconos decorativos junto al texto, sin sustituir las etiquetas. Mantener contraste y coherencia de tamaño.

## Trayectoria

Cronología vertical editorial sin línea central, carrusel ni desplazamiento horizontal.
Fecha en columna estrecha y puesto, organización, descripción y capacidades en columna ancha;
apilada en móvil. Entrada más reciente con mayor jerarquía, sin ocultar el resto en pestañas.
Reutilizar únicamente datos revisados. `docs/content/professional-profile.md` es privado;
`src/data/trayectoria.ts` y el componente antiguo son antecedentes, no permiso de publicación.
Hace falta inventario aprobado de puestos, organizaciones, periodos y responsabilidades.
Mientras falten, conservar el contenido genérico aprobado, sin filas ficticias visibles.

## Contacto y ritmo

Solo botones: Email principal; GitHub y LinkedIn secundarios con borde discreto,
altura común de al menos 48px y alineación consistente. No mostrar la dirección en texto.
Conservar semántica mailto y una indicación breve, si se necesita, de que abre el cliente de correo.
Secciones principales: separación fluida de 96–160px escritorio y 64–96px móvil,
con tokens compartidos y agrupaciones internas de 16/24/32px. Ajustar al contenido real.
Marcos exteriores coherentes; párrafos con medida legible. No aplicar min-height:100vh a todas las secciones.

## Archivo y navegación

El archivo aporta los cinco casos frente a tres destacados. Conservar un H1 «Proyectos» / «Projects»
alineado con las tarjetas y eliminar su etiqueta superior redundante. Retorno visible al inicio.
Navegación PUSH a otra ruta: inicio de página y foco en main. POP: restaurar scroll anterior.
Anclas: ir al objetivo tras renderizar, respetando cabecera y movimiento reducido.
Cambio de idioma: conservar ruta y posición. Entrada directa/recarga: ruta y hash funcionales.
No añadir smooth scroll global que impida desplazamientos instantáneos entre rutas.

## Fondo y movimiento

Textura de papel muy fina, estática, repetible y ligera; no una imagen 4K global.
Halo petróleo de baja intensidad localizado detrás del retrato, solo si no duplica su fondo.
Parallax localizado: retrato y una portada destacada, desplazamiento máximo 16–24px;
nunca texto, botones o scroll horizontal. Transform/opacity, sin blur animado de toda la pantalla.
Preferir CSS con @supports; alternativa estática. Desactivar con prefers-reduced-motion y en móvil táctil.
Contenido visible desde el principio; sin esperas por animaciones. Sin dependencias nuevas para estos efectos.

## Comprobación y publicación

Ambos idiomas; 320/390/768/1440px; zoom 200%; teclado y foco; movimiento reducido;
historial y anclas; fallback multimedia; enlaces válidos; sin saltos de layout por imágenes.
Objetivos de rendimiento: LCP <=2.5s, CLS <=0.1, INP <=200ms como objetivos de campo,
no como afirmaciones basadas solo en Lighthouse. Conservar presupuesto de bundle y medir nuevos medios.
Trabajar en redesign/ego-v2. Push de preview, PR, merge y producción sujetos al límite de AGENTS.md.

## Material pendiente

Actualización de ejecución: experiencia y datos de Casa Húmedo ya aprobados desde
la web pública, según `docs/content/2026-11-05-public-content-review.md`.
Los únicos medios pendientes son los de proyectos; por indicación del propietario
se conservan las ilustraciones actuales. El estado siguiente refleja la planificación original.

Retrato disponible y autorizado. No se han adjuntado aún portadas/logos/vídeos específicos
de los proyectos: la segunda imagen es referencia de la ficha actual. Faltan medios aprobados,
datos de experiencia y tecnologías/descripción de Casa Húmedo. No bloquean layout ni navegación,
pero sí declarar completa la publicación de todo el contenido.

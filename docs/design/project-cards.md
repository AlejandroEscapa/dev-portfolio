# Tarjetas y casos de proyecto EGO v2

> Nota de continuidad: esta guía conserva decisiones y candidatos históricos.
> Para la implementación y hoja de ruta vigentes consulta `docs/CODEBASE-MAP.md`.

## Portada y archivo

Los proyectos seleccionados forman una cuadrícula editorial tipo bento: jerarquía por tamaño y composición, no por puntuaciones. El archivo completo también utiliza un mosaico asimétrico que repite un patrón de cinco elementos y se adapta a grupos incompletos. Un enlace con el total del catálogo lleva al archivo; ningún carrusel es el único acceso. Los casos individuales deben poder abrirse, leerse y cerrarse con teclado.

## Contenido mínimo de cada caso

- nombre publicable y estado (personal, académico, práctica formativa o trabajo profesional);
- problema o contexto permitido;
- rol y contribución individual;
- decisiones o integración relevante;
- resultado respaldado por fuente;
- tecnologías que se puedan defender;
- fecha y enlace comprobado, si corresponde;
- aviso de privacidad o permisos cuando limite el detalle.

## Medios

1. Preferir capturas auténticas de proyecto propio y autorizadas, con tamaño y texto legibles.
2. Para trabajo profesional de terceros, no capturar ni recrear paneles, tickets, pantallas, datos o infraestructura del cliente. Usar arte abstracto editorial o una imagen autorizada.
3. Si no existe un medio apropiado, usar fotografía profesional de un banco con licencia verificada o una composición neutral; no simular un producto.
4. Optimizar formato, dimensiones, carga diferida y texto alternativo; evitar movimiento automático.

## Galerías de los TFM (12 de noviembre de 2026)

GameVision: búsqueda, detalle y noticias. MatchVision: inicio, partidos (estado
vacío) y ajustes. Tres imágenes WebP por ficha, proporciones originales y alt
bilingüe; la primera también sirve de portada. No se publica el perfil con correo
personal. Los vídeos originales requieren edición y todavía no están conectados.

## Casos candidatos históricos — no son la selección vigente

La selección pública cerrada es GameVision, MatchVision, BD Películas, Casa Húmedo y Sync App (en desarrollo). WMS, NixNexo y Leasba están excluidos; la lista siguiente es un antecedente histórico y no autoriza su publicación.

- WMS: trabajo evolutivo sobre sistema ajeno, siempre anonimizado.
- NixNexo: práctica formativa finalizada; validar permiso y nombre público.
- GameVision y MatchVision: TFM; validar demos, repositorios y permisos de imágenes.
- Sync App: en desarrollo; comunicar estado sin afirmar lanzamiento.
- Leasba: decidir si se trata como experiencia o proyecto tras contrastar fechas, rol y fuente canónica.

El orden de portada y los medios dependen del contenido y material comprobados; la selección de cinco casos está cerrada.

## Capturas de GameVision actualizadas — 13/11/2026

Se usan los recortes originales `gameSearch2.png`, `gameDetails2.png`, `main2.png`
y `share2.png` de la carpeta Imagenes GameVision del propietario. Orden: búsqueda
(portada), ficha, noticias y compartir. Versiones WebP en `public/images/projects/`,
con dimensiones 1080×796, 1080×1528, 1080×949 y 1080×706. Sin zoom adicional.
Los originales permanecen intactos. Esta selección sustituye las tres capturas
anteriores descritas en apartados históricos; MatchVision y Sync no cambian.

## MatchVision — selección del 13/11/2026

La selección vigente es logotipo (también portada), ligas (`HomeScreen2.png`),
noticia (`HomeScreene2.png`) y ajustes (`SettingsScreen2.png`). Optimización WebP
con proporciones originales, sin zoom. Se retira la pantalla vacía de partidos
de la galería. `ProfileScreen2.png` se excluye por su correo visible. Esta
selección sustituye el orden y medios de MatchVision descritos anteriormente.

Actualización posterior del 13/11: se vuelven a importar los cuatro archivos
terminados en 2, incluidos perfil y los tamaños actualizados de noticia y ajustes.
La galería vigente tiene cinco medios: logo, ligas, noticia, perfil y ajustes.
El PNG `matchvision-mark-transparent.png` es una versión con alpha generada con
imagegen; no se conecta a la UI porque introduce variaciones de color respecto
al logo original. Se conserva como recurso independiente para revisión.

Último ajuste del 13/11: ambos TFM empiezan con su logo original, centrado
sobre el fondo gris secondary. Se integra su fondo claro mediante mix-blend-mode:
darken; GameVision aplica contrast(1.1) para igualar el fondo casi blanco. El PNG
generado de MatchVision sigue sin utilizarse. GameVision usa logo.png proporcionado
por el propietario, optimizado en gamevision-logo.webp, y conserva después las
cuatro capturas. Ambos casos tienen cinco diapositivas. MatchVision vuelve a
importar todas las versiones 2 con sus nuevos tamaños (noticia 1080×1108 y ajustes
1080×1033). No se han cambiado los originales.

## BD Películas — imágenes del Escritorio (13/11/2026)

La galería vigente sustituye las cinco referencias anteriores por bd1.png a
bd5.png proporcionados en el Escritorio. Orden: catálogo (también portada),
recomendaciones, gustos, comparativa de valoraciones y lista completa. Versiones
WebP en public/images/projects/bd-peliculas-{catalogo,recomendaciones,gustos,
valoraciones,lista}.webp. Se conservan proporciones y contenido completos con
object-fit: contain, centrado y padding interior común de .75rem a 1.25rem.
El espacio libre varía con la relación de aspecto; no se fuerza el relleno ni
se recorta contenido para igualarlo. Alt ES/EN describen las capturas sin
atribuirles datos ficticios. Los originales permanecen intactos en el Escritorio.

### Legibilidad de BD Películas

La ficha de BD Películas usa `case-content--wide`: galería de ancho completo y
datos debajo. Las cinco imágenes usan WebP sin pérdida a sus dimensiones originales;
se comprobó igualdad de píxeles RGB con los PNG aportados. Se conserva el encuadre
completo con contain y márgenes. En móvil la anchura disponible sigue limitando
el tamaño del texto de las capturas. El catálogo pesa aproximadamente 641 KiB.

### Sync — logo añadido el 13/11/2026

La portada y primera diapositiva usan `public/images/projects/sync-logo.png`,
copia del logo transparente proporcionado por el propietario. La galería
continúa con `sync-panel.webp`, `sync-metricas.webp` y `sync-analisis.webp`.
Las capturas muestran datos ficticios y no se han modificado.

### Sync — nuevas capturas del propietario (13/11/2026)

Galería vigente: logo, panel 1 y 2, métricas 1 y 2, análisis 1 PNG y JPG,
y patrones. Las siete capturas del Escritorio se han convertido a WebP sin
pérdida, con dimensiones y encuadre intactos y margen interior común; se
conservan ambas versiones de análisis 1 a petición del propietario. El contenido
de bienestar es de demostración; la etiqueta «AI Insights» en la imagen no
prueba coaching con IA, que sigue descrito como previsto.

El propietario solicitó retirar la segunda captura de análisis repetida (la
versión JPG). La galería vigente tiene siete medios: logo y seis capturas.

### Casa Húmedo — medios actualizados (13/11/2026)

La galería vigente contiene portada, filosofía,
vídeo de filosofía, vídeo de carta, ubicación, resumen y reserva. Las cinco
capturas están optimizadas como WebP en public/images/projects/casa-*.webp.
Los dos vídeos están en public/videos/casa-*-sin-audio.mp4: copias de las
grabaciones del propietario sin pista de audio, con pósteres extraídos del
vídeo y carga preload=none. La grabación de carta pesa aproximadamente 6,5 MB
y la de filosofía 0,6 MB; solo se solicitan al reproducir según el navegador.
El encuadre de detalle usa contain y margen interior; los controles se adaptan
a siete elementos en móvil. Los textos indican que el restaurante y las
reservas son un concepto ilustrativo. Los originales permanecen en el Escritorio.

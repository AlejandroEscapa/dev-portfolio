# Hero «Firma»: ronda 6 sobre N3a

Fecha: 3 de diciembre de 2026. Estado: **propuestas para elegir**.

Maqueta: [2026-12-02-hero-maquetas.html](../../maquetas/2026-12-02-hero-maquetas.html), fila «Ronda 6»
(`#v=n4o` … `#v=n4s`). Las rondas anteriores siguen en la maqueta.

## Petición del dueño

Partiendo de N3a · Dos estados:

1. Retrato más a la derecha, con más margen respecto al texto y los botones.
2. Firma menos alta: con el tamaño de tableta queda mucho mejor que el 50/50 vertical de escritorio.
3. GitHub y LinkedIn solo con icono.
4. Tres o cuatro diseños más, dos de ellos rompedores. El borrado y la reescritura de la firma
   «no termina de convencer de raíz».

## Ajustes comunes (O, P, Q, R y S)

- Retrato: `right: -min(9rem, margen)` y ancho `min(44rem, 46vw, alto del hero)`; el `h1` queda en
  `min(32rem, 46%)` y el lede en `min(28rem, 42%)`. A 1440 px quedan unos 100 px entre el texto y la mano.
- Firma en flujo encima del nombre, `clamp(10rem, 15vw, 15.5rem)` de ancho (unos 100 px de alto a 1440);
  en móvil `min(12.5rem, 56%)`.
- GitHub y LinkedIn como botones cuadrados de icono (44 px mínimo) con `aria-label`.

## Variantes

| Vista | Relevo de la firma | A favor | En contra |
| --- | --- | --- | --- |
| **O · N3a ajustada** | Igual que N3a: se borra al subir y se escribe en la cabecera | Solo cambia lo pedido | Mantiene el borrar y escribir que no convence |
| **P · La firma viaja** | Se encoge y se desliza con el scroll hasta su sitio en la cabecera; la cabecera se ancla al llegar | Una sola firma de principio a fin; nada desaparece | Va pegada al scroll: necesita pulido para que no tiemble; con movimiento reducido pasa a fundido |
| **Q · Pasa por debajo** | La barra toma fondo al bajar; la firma grande se esconde debajo con el scroll normal y, cuando ya no se ve, se escribe la pequeña | La más tranquila y la más fácil de implementar | Menos sensación de relevo |
| **R · Autógrafo** (rompedora) | La firma se escribe inclinada sobre el retrato, como una foto firmada, después de que suba la imagen; se va con el retrato | El nombre gana tamaño; gesto con personalidad | La firma tapa parte de la camiseta; si cambia el retrato hay que recolocarla |
| **S · Firma de fondo** (rompedora) | La firma ocupa el hero en trazo petróleo muy suave, por detrás del retrato y del texto, y se escribe despacio | La firma es el fondo, no un elemento más; editorial | El trazo cruza el lede: no puede ganar contraste sin dañar la lectura |

R, Q y S comparten el relevo «por debajo»: nada se borra, y la firma pequeña se escribe cuando
la grande ya no se ve.

## Elegida: S · Firma de fondo

Decisión del dueño (3 de diciembre de 2026), con dos ajustes ya aplicados en la maqueta:

- Firma de fondo más suave: trazo petróleo con alfa de 0,15 a 0,115; la aurora verde baja al 72 % de opacidad solo en esta vista.
- La firma de la cabecera se ve fija desde el principio, sin animación. No hay relevo: la cabecera
  siempre enlaza a inicio, y la firma grande es textura, no un segundo logotipo.

## Recomendación previa

**P · La firma viaja** si se quiere conservar la idea de relevo sin que nada desaparezca: es
la respuesta directa a lo que no convencía. Si se busca más carácter, **R · Autógrafo** con el
relevo de Q.

## Verificado en la maqueta

- 1440 × 900: las cinco vistas, más P en tres puntos del scroll y Q anclada.
- 390 × 844: O, R y S; sin desbordamiento horizontal en las cinco.
- Sin comprobar: 320 px, 1881 px, versión EN y movimiento reducido.

> Histórico: este documento conserva un plan o diseño anterior. El estado y la hoja de ruta vigentes están en [docs/CODEBASE-MAP.md](../../CODEBASE-MAP.md).

# Experiencia y herramientas — diseño propuesto

Estado: diseño aprobado por el propietario e implementado localmente.
Ámbito: portada del portfolio editorial de `redesign/ego-v2`, en español e inglés.
Conservar los iconos SVG, la paleta, los separadores y los espaciados entre secciones ya acordados.

## Objetivo

Permitir explorar la experiencia sin convertir la portada en una cronología larga y
dar a las herramientas una jerarquía clara con los iconos y nombres actuales.

## Alternativas y elección

Experiencia: el propietario ha elegido tres tarjetas desplegables frente a pestañas
o una página de archivo. Herramientas: ha elegido la composición editorial con el
título arriba y cuatro grupos frente a un bento o una lista por filas.

## Experiencia: comportamiento

- Tres tarjetas base: Desarrollo, Cocina y Logística. En escritorio forman una fila;
  en móvil se apilan. Cada tarjeta identifica su categoría y tiene un control visible
  con el estado abierto/cerrado. El texto inicial es breve y fiel a los datos aprobados.
- Al abrir una tarjeta se ven sus experiencias, con puesto, organización, periodo,
  resumen y tecnologías cuando correspondan. Solo una tarjeta está desplegada a la vez;
  volver a pulsarla la cierra. No se corta el texto ni se anima la altura si el usuario
  prefiere movimiento reducido.
- Desarrollo contiene Creators Co., MAS Ingeniería y Leasba. Cocina contiene UDON,
  PEZ TOMILLO SL y Alsea. Logística presenta el trabajo de software con el sistema de
  gestión de almacenes de Creators Co., tal como confirmó el propietario; no se afirma
  un puesto de logística ni una relación laboral adicional.
- «Ver experiencia completa» cambia a una lista cronológica con las seis etapas,
  cada una una sola vez; «Volver a categorías» recupera las tres tarjetas. Se conservan
  los mismos datos y traducciones, no copias independientes. La nota de hostelería
  permanece junto a Experiencia y Formación continúa como sección separada.
- Al cambiar de vista, el foco permanece en un control válido y el visitante puede
  operar todo con teclado. Usar botones semánticos con `aria-expanded` y asociación
  a sus paneles, sin controles interactivos anidados. El contenido funciona en móvil,
  a 320px y con textos más largos en cualquiera de los idiomas.

## Herramientas: composición

- H2 «Herramientas» / «Tools» alineado al borde izquierdo del contenido, por encima de
  los cuatro grupos. Se eliminan las frases descriptivas repetitivas de cada grupo.
- Grupos Móvil, Web, Datos y sistemas, e IA aplicada con sus iconos y nombres actuales.
  No aumentar ni reducir la lista de tecnologías. Cada grupo tiene un H3 reconocible;
  nombres e iconos van juntos, envuelven con naturalidad y mantienen alineación.
- Cuatro columnas en escritorio amplio, dos en intermedio y una en móvil pequeño;
  anchuras fluidas y espacio entre grupos suficiente sin alterar el espacio exterior
  que separa esta sección de las contiguas. Los iconos son decorativos cuando el
  nombre está visible; foco y contraste siguen el sistema existente.

## Verificación y límites

- Comprobar categorías abiertas/cerradas, cambio a lista completa y retorno, teclado,
  foco, textos ES/EN y ausencia de duplicados en la lista completa.
- Comprobar 320, 390, 768 y 1440px, ampliación de texto, movimiento reducido y que
  al abrir paneles el texto se mantiene íntegro. No modificar el resto de rutas.
- No incorporar empleos, fechas, métricas ni medios nuevos. El trabajo en el WMS se
  presenta como desarrollo aplicado a logística. No publicar ni desplegar este cambio
  hasta cumplir los límites de `AGENTS.md`.

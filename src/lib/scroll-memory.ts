// Posición de scroll de cada entrada del historial (clave de React Router). La escribe RouteScroll y la lee también la
// vuelta animada de la ficha (case-transition), que tiene que dejar la portada en su sitio antes de la captura.
const positions = new Map<string, { x: number; y: number }>();

export function rememberScroll(key: string, x: number, y: number) {
  positions.set(key, { x, y });
  if (positions.size > 100) positions.delete(positions.keys().next().value!);
}

export function savedScroll(key: string | undefined) {
  return key ? positions.get(key) : undefined;
}

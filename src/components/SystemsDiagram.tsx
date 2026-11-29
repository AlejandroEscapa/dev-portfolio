import { useLanguage } from "@/context/LanguageContext";

type Node = { id: string; titleKey?: string; title?: string; lineKey: string };
type Placed = Node & { x: number; y: number; w: number; h: number };

const nodes: Node[] = [
  { id: "magento", title: "Magento", lineKey: "systems.integration" },
  { id: "odoo", title: "Odoo", lineKey: "systems.integration" },
  { id: "wms", title: "WMS", lineKey: "systems.wms_line" },
  { id: "android", titleKey: "systems.android", lineKey: "systems.android_line" },
  { id: "db", title: "SQL Server · MySQL", lineKey: "systems.db_line" },
];

// Coordenadas por layout; las conexiones siempre parten del WMS (sin flechas: no se afirma dirección)
const wide = { w: 720, h: 240, boxes: [[10, 20, 200, 90], [10, 130, 200, 90], [260, 55, 200, 130], [510, 20, 200, 90], [510, 130, 200, 90]] };
const tall = { w: 320, h: 470, boxes: [[10, 8, 140, 78], [170, 8, 140, 78], [10, 168, 300, 110], [10, 360, 140, 98], [170, 360, 140, 98]] };

function place(layout: typeof wide): Placed[] {
  return nodes.map((node, i) => { const [x, y, w, h] = layout.boxes[i]; return { ...node, x, y, w, h }; });
}

// Líneas de texto del nodo: en el layout vertical las cajas inferiores son estrechas y el título se parte en dos
const lines = (n: Placed, vertical: boolean, t: (key: string) => string) => {
  const title = n.title ?? t(n.titleKey!);
  const parts = vertical && n.w < 200 ? (title.includes(" · ") ? title.split(" · ") : title.split(" ")) : [title];
  return [...parts, t(n.lineKey)];
};

/** Mapa de sistemas del WMS: un SVG ancho y otro vertical según el ancho del contenedor; solo se expone la descripción. */
export function SystemsDiagram() {
  const { t } = useLanguage();
  const render = (layout: typeof wide, className: string, vertical: boolean) => {
    const placed = place(layout);
    const hub = placed[2];
    return <svg className={className} viewBox={`0 0 ${layout.w} ${layout.h}`} aria-hidden="true" focusable="false">
      {placed.filter(n => n.id !== "wms").map(n => {
        const x1 = vertical ? n.x + n.w / 2 : n.x < hub.x ? hub.x : hub.x + hub.w;
        const y1 = vertical ? (n.y < hub.y ? hub.y : hub.y + hub.h) : hub.y + hub.h / 2;
        const x2 = vertical ? x1 : n.x < hub.x ? n.x + n.w : n.x;
        const y2 = vertical ? (n.y < hub.y ? n.y + n.h : n.y) : n.y + n.h / 2;
        return <path key={n.id} d={`M${x1} ${y1} L${x2} ${y2}`} className="diagram-arrow" />;
      })}
      {placed.map(n => <g key={n.id}>
        <rect x={n.x} y={n.y} width={n.w} height={n.h} rx="12" className={`diagram-box${n.id === "wms" ? " diagram-box--copilot" : ""}`} />
        {lines(n, vertical, t).map((text, i, all) => <text key={i} x={n.x + 16} y={n.y + n.h / 2 + 5 + (i - (all.length - 1) / 2) * 24} className={i === all.length - 1 ? "diagram-line" : "diagram-title"}>{text}</text>)}
      </g>)}
    </svg>;
  };
  return <div className="project-diagram systems-diagram" role="img" aria-label={t("systems.description")}>
    {render(wide, "project-diagram-wide", false)}
    {render(tall, "project-diagram-tall", true)}
  </div>;
}

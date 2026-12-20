export type ImageFraming = { fit: "contain" | "cover"; position: string; zoom: number };
// `capability` liga una captura con una fila de «Qué construí»: al pulsarla, la galería salta a ella.
type MediaBase = { src: string; altKey: string; width: number; height: number; capability?: string };
export type ProjectMedia =
  | (MediaBase & { type: "image"; role?: "logo"; shape?: "mobile"; framing?: { card?: ImageFraming; detail?: ImageFraming } })
  | (MediaBase & { type: "video"; poster: string; autoPlay?: boolean });

export type ProjectState = "finished" | "evolving" | "in-development" | "prototype" | "concept";

/**
 * Ficha 2.0. Las claves de texto salen del id por convención (ver `storyKey`), así que añadir un proyecto es rellenar
 * estos campos y sus textos. Toda sección sin contenido real se omite: no hay relleno.
 * Guía y presupuestos de texto: docs/design/2026-12-14-ficha-2-estructura.md.
 */
export type CaseStudy = {
  id: string;
  nameKey: string;
  summaryKey: string;
  platform: "Android" | "iOS" | "Web" | "AI";
  category: "academic" | "personal" | "professional";
  /** Franja: Plataforma · Origen · Año · Mi papel · Estado · Stack. `contextKey` es el origen, sin año. */
  contextKey: string;
  /** Año del proyecto; sin año verificado, la franja omite la casilla. */
  year?: number;
  roleKey: string;
  state: ProjectState;
  technologies: string[];
  media?: ProjectMedia;
  gallery?: ProjectMedia[];
  mediaNoteKey?: string;
  demoUrl?: string;
  githubUrl?: string;
  privateRepository?: boolean;
  /** Solo en el archivo (/projects): fuera de la hoja de la portada y de su teletipo. */
  archived?: boolean;
  story: {
    /** 01 · El reto. */
    challenge?: boolean;
    /** 02 · Qué construí: 3–4 capacidades. */
    capabilities: string[];
    /** 03 · Decisiones: 1–3, cada una con por qué y descarte. */
    decisions?: string[];
    /** 04 · Cómo lo trabajé: hasta 3 pasos. */
    process?: string[];
    /** 05 · Estado y siguiente paso. */
    status?: boolean;
  };
};

export const storyKey = (project: Pick<CaseStudy, "id">, ...parts: string[]) => ["case.study", project.id, ...parts].join(".");
/** Tecnologías que caben en la franja de la ficha; si hay más, la historia añade «Stack completo». */
export const STACK_PREVIEW = 4;

export const caseStudies: CaseStudy[] = [
  {
    id: "gamevision",
    platform: "Android",
    category: "academic",
    contextKey: "case.context.gamevision",
    year: 2026,
    roleKey: "case.role.solo",
    state: "evolving",
    story: { challenge: true, capabilities: ["discover", "library", "next", "social"], decisions: ["catalog", "steam", "identity"], process: ["phases", "records", "tests"], status: true },
    media: { type: "image", src: "/images/projects/gamevision-search.webp", altKey: "case.gamevision.search_alt", width: 1080, height: 796, shape: "mobile" },
    gallery: [
      { type: "image", src: "/images/projects/gamevision-search.webp", altKey: "case.gamevision.search_alt", width: 1080, height: 796, shape: "mobile", capability: "discover" },
      { type: "image", src: "/images/projects/gamevision-detail.webp", altKey: "case.gamevision.game_detail_alt", width: 1080, height: 1528, shape: "mobile" },
      { type: "image", src: "/images/projects/gamevision-news.webp", altKey: "case.gamevision.news_alt", width: 1080, height: 949, shape: "mobile", capability: "social" },
      { type: "image", src: "/images/projects/gamevision-logo.webp", role: "logo", altKey: "case.gamevision.logo_alt", width: 483, height: 177 },
    ],
    nameKey: "case.gamevision.name",
    summaryKey: "case.gamevision.summary",
    technologies: ["Kotlin", "Jetpack Compose", "RAWG", "Firebase", "Room", "Hilt", "Cloudflare Workers"],
    githubUrl: "https://github.com/AlejandroEscapa/GameVisionTFM",
  },
  {
    id: "matchvision",
    platform: "iOS",
    category: "academic",
    contextKey: "case.context.matchvision",
    year: 2026,
    roleKey: "case.role.solo",
    state: "finished",
    story: { capabilities: ["matches", "standings", "players", "favourite"], status: true },
    media: { type: "image", src: "/images/projects/matchvision-home.webp", altKey: "case.matchvision.home_alt", width: 1080, height: 750, shape: "mobile" },
    gallery: [
      { type: "image", src: "/images/projects/matchvision-home.webp", altKey: "case.matchvision.home_alt", width: 1080, height: 750, shape: "mobile", capability: "matches" },
      { type: "image", src: "/images/projects/matchvision-news.webp", altKey: "case.matchvision.news_alt", width: 1080, height: 1108, shape: "mobile" },
      { type: "image", src: "/images/projects/matchvision-profile.webp", altKey: "case.matchvision.profile_alt", width: 1080, height: 1209, shape: "mobile", capability: "favourite" },
      { type: "image", src: "/images/projects/matchvision-settings.webp", altKey: "case.matchvision.settings_alt", width: 1080, height: 1033, shape: "mobile" },
      { type: "image", src: "/images/projects/matchvision-logo.webp", role: "logo", altKey: "case.matchvision.image_alt", width: 350, height: 214 },
    ],
    nameKey: "case.matchvision.name",
    summaryKey: "case.matchvision.summary",
    technologies: ["Swift", "SwiftUI", "Firebase", "API-Football", "NewsAPI"],
    githubUrl: "https://github.com/AlejandroEscapa/MatchVisionTFM",
  },
  {
    id: "bd-peliculas",
    archived: true,
    platform: "Web",
    category: "personal",
    contextKey: "case.context.bd-peliculas",
    year: 2026,
    roleKey: "case.role.solo",
    state: "finished",
    story: { challenge: true, capabilities: ["panel", "reasons", "taste", "list"], decisions: ["delta", "gaps", "static"], process: ["tests", "publish"], status: true },
    media: { type: "image", src: "/images/projects/bd-peliculas-catalogo.webp", altKey: "case.bdpeliculas.catalogue_alt", width: 1426, height: 935 },
    gallery: [
      { type: "image", src: "/images/projects/bd-peliculas-catalogo.webp", altKey: "case.bdpeliculas.catalogue_alt", width: 1426, height: 935, capability: "panel", framing: { detail: { fit: "contain", position: "center", zoom: 0.95 } } },
      { type: "image", src: "/images/projects/bd-peliculas-recomendaciones.webp", altKey: "case.bdpeliculas.recommendations_alt", width: 1108, height: 583, capability: "reasons" },
      { type: "image", src: "/images/projects/bd-peliculas-gustos.webp", altKey: "case.bdpeliculas.tastes_alt", width: 1157, height: 342, capability: "taste" },
      { type: "image", src: "/images/projects/bd-peliculas-valoraciones.webp", altKey: "case.bdpeliculas.ratings_alt", width: 1132, height: 461 },
      { type: "image", src: "/images/projects/bd-peliculas-lista.webp", altKey: "case.bdpeliculas.list_alt", width: 1153, height: 567, capability: "list" },
    ],
    demoUrl: "https://bd-peliculas-weld.vercel.app/demo",
    nameKey: "case.bdpeliculas.name",
    summaryKey: "case.bdpeliculas.summary",
    technologies: ["Python", "SQLite", "HTML/CSS/JavaScript", "TMDB", "OMDb", "unittest"],
  },
  {
    id: "casahumedo",
    archived: true,
    platform: "Web",
    category: "personal",
    contextKey: "case.context.casahumedo",
    year: 2026,
    roleKey: "case.role.solo",
    state: "concept",
    mediaNoteKey: "case.casahumedo.demo_note",
    story: { challenge: true, capabilities: ["identity", "menu", "booking", "location"], decisions: ["content", "capacity"], status: true },
    media: { type: "image", src: "/images/projects/casa-portada.webp", altKey: "case.casahumedo.cover_alt", width: 1506, height: 856 },
    gallery: [
      { type: "image", src: "/images/projects/casa-portada.webp", altKey: "case.casahumedo.cover_alt", width: 1506, height: 856, capability: "identity" },
      { type: "image", src: "/images/projects/casa-filosofia.webp", altKey: "case.casahumedo.philosophy_alt", width: 842, height: 491 },
      { type: "video", src: "/videos/casa-filosofia-sin-audio.mp4", poster: "/images/projects/casa-filosofia-video.webp", altKey: "case.casahumedo.philosophy_video_alt", width: 1300, height: 734, autoPlay: true },
      { type: "video", src: "/videos/casa-carta-sin-audio.mp4", poster: "/images/projects/casa-carta-video.webp", altKey: "case.casahumedo.menu_video_alt", width: 1478, height: 770, autoPlay: true, capability: "menu" },
      { type: "image", src: "/images/projects/casa-ubicacion.webp", altKey: "case.casahumedo.location_alt", width: 1303, height: 582, capability: "location" },
      { type: "image", src: "/images/projects/casa-resumen.webp", altKey: "case.casahumedo.summary_alt", width: 1313, height: 458 },
      { type: "image", src: "/images/projects/casa-reserva.webp", altKey: "case.casahumedo.booking_alt", width: 1139, height: 672, capability: "booking" },
    ],
    nameKey: "case.casahumedo.name",
    summaryKey: "case.casahumedo.summary",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Framer Motion"],
  },
  {
    id: "sync-app",
    platform: "Android",
    category: "personal",
    contextKey: "case.context.sync-app",
    year: 2026,
    roleKey: "case.role.solo",
    state: "in-development",
    mediaNoteKey: "case.sync.demo_note",
    story: { challenge: true, capabilities: ["score", "trends", "patterns"], decisions: ["rules", "source", "demo"], process: ["audit"], status: true },
    media: { type: "image", src: "/images/projects/sync-metricas1.webp", altKey: "case.sync.metrics1_alt", width: 713, height: 540, shape: "mobile" },
    gallery: [
      { type: "image", src: "/images/projects/sync-panel1.webp", altKey: "case.sync.panel1_alt", width: 713, height: 643, shape: "mobile", capability: "score" },
      { type: "image", src: "/images/projects/sync-panel2.webp", altKey: "case.sync.panel2_alt", width: 713, height: 606, shape: "mobile" },
      { type: "image", src: "/images/projects/sync-metricas1.webp", altKey: "case.sync.metrics1_alt", width: 713, height: 540, shape: "mobile", capability: "trends" },
      { type: "image", src: "/images/projects/sync-metricas2.webp", altKey: "case.sync.metrics2_alt", width: 713, height: 614, shape: "mobile" },
      { type: "image", src: "/images/projects/sync-analisis1-png.webp", altKey: "case.sync.insight1_alt", width: 713, height: 530, shape: "mobile", capability: "patterns" },
      { type: "image", src: "/images/projects/sync-patrones.webp", altKey: "case.sync.patterns_alt", width: 713, height: 577, shape: "mobile" },
      { type: "image", src: "/images/projects/sync-logo.png", role: "logo", altKey: "case.sync.logo_alt", width: 298, height: 300 },
    ],
    nameKey: "case.sync.name",
    summaryKey: "case.sync.summary",
    technologies: ["Kotlin", "Jetpack Compose", "Health Connect", "Hilt", "DataStore", "JUnit 5"],
    privateRepository: true,
  },
  {
    id: "copiloto-cerebro",
    platform: "AI",
    category: "professional",
    contextKey: "case.context.copiloto-cerebro",
    roleKey: "case.role.workflow",
    state: "evolving",
    // Texto profesional: solo se reordena; cualquier cambio de contenido pasa por el propietario.
    story: { capabilities: ["feature1", "feature2", "feature3", "feature4"], process: ["review"] },
    media: { type: "image", src: "/images/projects/copiloto-flujo.svg", altKey: "case.copilot.flow_alt", width: 1600, height: 900 },
    gallery: [
      { type: "image", src: "/images/projects/copiloto-flujo.svg", altKey: "case.copilot.flow_alt", width: 1600, height: 900 },
    ],
    nameKey: "case.copilot.name",
    summaryKey: "case.copilot.summary",
    technologies: ["Cursor", "MCP", "Markdown"],
  },
  {
    id: "agent-harness",
    platform: "AI",
    category: "personal",
    contextKey: "case.context.agent-harness",
    year: 2026,
    roleKey: "case.role.solo",
    state: "in-development",
    mediaNoteKey: "case.harness.art_note",
    story: { challenge: true, capabilities: ["define", "skills", "context", "evaluate"], decisions: ["responsibility", "library"], status: true },
    media: { type: "image", src: "/images/projects/ae-harness-anatomia.svg", altKey: "case.harness.anatomy_alt", width: 1600, height: 900 },
    gallery: [
      { type: "image", src: "/images/projects/ae-harness-anatomia.svg", altKey: "case.harness.anatomy_alt", width: 1600, height: 900 },
      { type: "image", src: "/images/projects/ae-harness-definicion.webp", altKey: "case.harness.definition_alt", width: 1672, height: 941, capability: "define" },
      { type: "image", src: "/images/projects/ae-harness-procedimientos.webp", altKey: "case.harness.process_alt", width: 1672, height: 941, capability: "skills" },
      { type: "image", src: "/images/projects/ae-harness-evaluacion.webp", altKey: "case.harness.evaluation_alt", width: 1672, height: 941, capability: "evaluate" },
    ],
    nameKey: "case.harness.name",
    summaryKey: "case.harness.summary",
    technologies: ["Markdown", "AI agents", "Git"],
  },
];

// Single display order shared by the home gallery and the /projects archive (numbers Nº follow it):
// the incident copilot first, then master's apps, personal mobile work and AI; archived projects close the list.
const displayOrder = ["copiloto-cerebro", "gamevision", "matchvision", "sync-app", "agent-harness", "bd-peliculas", "casahumedo"];
export const featuredCaseStudies = displayOrder.map(id => caseStudies.find(project => project.id === id)!);
/** Home contact sheet: the catalogue without the projects that live only in the archive. */
export const homeCaseStudies = featuredCaseStudies.filter(project => !project.archived);

// Group labels shared by the home cards and the /projects sections.
export type ProjectGroup = "mobile" | "personal" | "ai";
// Nota opcional junto al recuento: matiza el grupo sin cargar el título gótico.
export const projectGroupNoteKey: Partial<Record<ProjectGroup, string>> = { mobile: "projects.group.mobile_note" };
export const projectGroupTitleKey: Record<ProjectGroup, string> = { mobile: "projects.group.mobile", personal: "projects.group.personal", ai: "section.ai_ecosystem" };
export const projectGroup = (project: CaseStudy): ProjectGroup => project.platform === "AI" ? "ai" : project.category === "academic" ? "mobile" : "personal";
export const isInDevelopment = (project: CaseStudy) => project.state === "in-development";

/** Every story text key a project needs, with its text budget in characters (see the Ficha 2.0 guide). */
export const storyTextKeys = (project: CaseStudy): { key: string; min?: number; max: number }[] => {
  const { challenge, capabilities, decisions = [], process = [], status } = project.story;
  return [
    ...(challenge ? [{ key: storyKey(project, "challenge"), min: 200, max: 360 }] : []),
    ...capabilities.flatMap(id => [{ key: storyKey(project, "cap", id, "title"), max: 32 }, { key: storyKey(project, "cap", id, "body"), max: 120 }]),
    ...decisions.flatMap(id => [{ key: storyKey(project, "decision", id, "title"), max: 60 }, { key: storyKey(project, "decision", id, "why"), max: 220 }, { key: storyKey(project, "decision", id, "dropped"), max: 90 }]),
    ...process.flatMap(id => [{ key: storyKey(project, "process", id, "title"), max: 32 }, { key: storyKey(project, "process", id, "body"), max: 200 }]),
    ...(status ? [{ key: storyKey(project, "status"), max: 280 }] : []),
  ];
};

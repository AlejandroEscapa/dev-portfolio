export type ImageFraming = { fit: "contain" | "cover"; position: string; zoom: number };
export type ProjectMedia = { type: "image"; src: string; altKey: string; width: number; height: number; role?: "logo"; shape?: "mobile"; framing?: { card?: ImageFraming; detail?: ImageFraming } } | { type: "video"; src: string; poster: string; altKey: string; width: number; height: number; autoPlay?: boolean };
export type CaseStudy = {
  platform: "Android" | "iOS" | "Web" | "AI";
  media?: ProjectMedia;
  gallery?: ProjectMedia[];
  demoUrl?: string;
  id: string;
  nameKey: string;
  summaryKey: string;
  detailKey?: string;
  mediaNoteKey?: string;
  category: "academic" | "personal" | "professional";
  status?: "in-development";
  technologies: string[];
  technical?: { architecture?: string; integrations?: string[] };
  story: { features: string[]; details: string[]; noteKey?: string; ordered?: boolean };
  githubUrl?: string;
  privateRepository?: boolean;
};

export const caseStudies: CaseStudy[] = [
  {
    id: "gamevision",
    technical: { architecture: "MVVM · Clean Architecture", integrations: ["RAWG API"] },
    story: { features: ["feature1", "feature2", "feature3", "feature4", "feature5", "feature6"], details: ["detail1"] },
    platform: "Android",
    media: { type: "image", src: "/images/projects/gamevision-search.webp", altKey: "case.gamevision.search_alt", width: 1080, height: 796, shape: "mobile" },
    gallery: [
      { type: "image", src: "/images/projects/gamevision-logo.webp", role: "logo", altKey: "case.gamevision.logo_alt", width: 632, height: 432 },
      { type: "image", src: "/images/projects/gamevision-search.webp", altKey: "case.gamevision.search_alt", width: 1080, height: 796, shape: "mobile" },
      { type: "image", src: "/images/projects/gamevision-detail.webp", altKey: "case.gamevision.game_detail_alt", width: 1080, height: 1528, shape: "mobile" },
      { type: "image", src: "/images/projects/gamevision-news.webp", altKey: "case.gamevision.news_alt", width: 1080, height: 949, shape: "mobile" },
    ],
    nameKey: "case.gamevision.name",
    summaryKey: "case.gamevision.summary",
    detailKey: "case.gamevision.detail",
    category: "academic",
    technologies: ["Kotlin", "Jetpack Compose", "RAWG API", "MVVM", "Clean Architecture"],
    githubUrl: "https://github.com/AlejandroEscapa/GameVisionTFM",
  },
  {
    id: "matchvision",
    technical: { architecture: "MVVM", integrations: ["Firebase", "API-Football"] },
    story: { features: ["feature1", "feature2", "feature3", "feature4", "feature5", "feature6"], details: ["detail1"] },
    platform: "iOS",
    media: { type: "image", src: "/images/projects/matchvision-home.webp", altKey: "case.matchvision.home_alt", width: 1080, height: 750, shape: "mobile" },
    gallery: [
      { type: "image", src: "/images/projects/matchvision-logo.webp", role: "logo", altKey: "case.matchvision.image_alt", width: 500, height: 500 },
      { type: "image", src: "/images/projects/matchvision-home.webp", altKey: "case.matchvision.home_alt", width: 1080, height: 750, shape: "mobile" },
      { type: "image", src: "/images/projects/matchvision-news.webp", altKey: "case.matchvision.news_alt", width: 1080, height: 1108, shape: "mobile" },
      { type: "image", src: "/images/projects/matchvision-profile.webp", altKey: "case.matchvision.profile_alt", width: 1080, height: 1209, shape: "mobile" },
      { type: "image", src: "/images/projects/matchvision-settings.webp", altKey: "case.matchvision.settings_alt", width: 1080, height: 1033, shape: "mobile" },
    ],
    nameKey: "case.matchvision.name",
    summaryKey: "case.matchvision.summary",
    detailKey: "case.matchvision.detail",
    category: "academic",
    technologies: ["Swift", "SwiftUI", "Firebase", "API-Football", "MVVM"],
    githubUrl: "https://github.com/AlejandroEscapa/MatchVisionTFM",
  },
  {
    id: "bd-peliculas",
    technical: { integrations: ["TMDB", "OMDb"] },
    story: { features: ["feature1", "feature2", "feature3", "feature4"], details: ["detail1", "detail2", "detail3"], ordered: true },
    platform: "Web",
    media: { type: "image", src: "/images/projects/bd-peliculas-catalogo.webp", altKey: "case.bdpeliculas.catalogue_alt", width: 1426, height: 935 },
    gallery: [
      { type: "image", src: "/images/projects/bd-peliculas-catalogo.webp", altKey: "case.bdpeliculas.catalogue_alt", width: 1426, height: 935, framing: { detail: { fit: "contain", position: "center", zoom: 0.95 } } },
      { type: "image", src: "/images/projects/bd-peliculas-recomendaciones.webp", altKey: "case.bdpeliculas.recommendations_alt", width: 1108, height: 583 },
      { type: "image", src: "/images/projects/bd-peliculas-gustos.webp", altKey: "case.bdpeliculas.tastes_alt", width: 1157, height: 342 },
      { type: "image", src: "/images/projects/bd-peliculas-valoraciones.webp", altKey: "case.bdpeliculas.ratings_alt", width: 1132, height: 461 },
      { type: "image", src: "/images/projects/bd-peliculas-lista.webp", altKey: "case.bdpeliculas.list_alt", width: 1153, height: 567 },
    ],
    demoUrl: "https://bd-peliculas-weld.vercel.app/demo",
    detailKey: "case.bdpeliculas.detail",
    nameKey: "case.bdpeliculas.name",
    summaryKey: "case.bdpeliculas.summary",
    category: "personal",
    technologies: ["Python", "SQLite", "HTML/CSS/JavaScript", "TMDB", "OMDb", "unittest"],
  },
  {
    id: "casahumedo",
    mediaNoteKey: "case.casahumedo.demo_note",
    technical: { integrations: ["Supabase"] },
    story: { features: ["feature1", "feature2", "feature3", "feature4"], details: ["detail1"] },
    platform: "Web",
    media: { type: "image", src: "/images/projects/casa-portada.webp", altKey: "case.casahumedo.cover_alt", width: 1506, height: 856 },
    gallery: [
      { type: "image", src: "/images/projects/casa-portada.webp", altKey: "case.casahumedo.cover_alt", width: 1506, height: 856 },
      { type: "image", src: "/images/projects/casa-filosofia.webp", altKey: "case.casahumedo.philosophy_alt", width: 842, height: 491 },
      { type: "video", src: "/videos/casa-filosofia-sin-audio.mp4", poster: "/images/projects/casa-filosofia-video.webp", altKey: "case.casahumedo.philosophy_video_alt", width: 1300, height: 734, autoPlay: true },
      { type: "video", src: "/videos/casa-carta-sin-audio.mp4", poster: "/images/projects/casa-carta-video.webp", altKey: "case.casahumedo.menu_video_alt", width: 1478, height: 770, autoPlay: true },
      { type: "image", src: "/images/projects/casa-ubicacion.webp", altKey: "case.casahumedo.location_alt", width: 1303, height: 582 },
      { type: "image", src: "/images/projects/casa-resumen.webp", altKey: "case.casahumedo.summary_alt", width: 1313, height: 458 },
      { type: "image", src: "/images/projects/casa-reserva.webp", altKey: "case.casahumedo.booking_alt", width: 1139, height: 672 },
    ],
    detailKey: "case.casahumedo.detail",
    nameKey: "case.casahumedo.name",
    summaryKey: "case.casahumedo.summary",
    category: "personal",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Framer Motion"],
  },
  {
    id: "sync-app",
    mediaNoteKey: "case.sync.demo_note",
    technical: { architecture: "MVVM", integrations: ["Health Connect"] },
    story: { features: ["feature1", "feature2", "feature3", "feature4", "feature5"], details: ["detail1"] },
    platform: "Android",
    media: { type: "image", src: "/images/projects/sync-metricas1.webp", altKey: "case.sync.metrics1_alt", width: 713, height: 540, shape: "mobile" },
    gallery: [
      { type: "image", src: "/images/projects/sync-logo.png", role: "logo", altKey: "case.sync.logo_alt", width: 500, height: 500 },
      { type: "image", src: "/images/projects/sync-panel1.webp", altKey: "case.sync.panel1_alt", width: 713, height: 643, shape: "mobile" },
      { type: "image", src: "/images/projects/sync-panel2.webp", altKey: "case.sync.panel2_alt", width: 713, height: 606, shape: "mobile" },
      { type: "image", src: "/images/projects/sync-metricas1.webp", altKey: "case.sync.metrics1_alt", width: 713, height: 540, shape: "mobile" },
      { type: "image", src: "/images/projects/sync-metricas2.webp", altKey: "case.sync.metrics2_alt", width: 713, height: 827, shape: "mobile" },
      { type: "image", src: "/images/projects/sync-analisis1-png.webp", altKey: "case.sync.insight1_alt", width: 713, height: 530, shape: "mobile" },
      { type: "image", src: "/images/projects/sync-patrones.webp", altKey: "case.sync.patterns_alt", width: 713, height: 577, shape: "mobile" },
    ],
    detailKey: "case.sync.detail",
    nameKey: "case.sync.name",
    summaryKey: "case.sync.summary",
    category: "personal",
    status: "in-development",
    technologies: ["Kotlin", "Jetpack Compose", "Health Connect", "Hilt", "MVVM"],
    privateRepository: true,
  },
  {
    id: "copiloto-cerebro",
    technical: { integrations: ["Redmine"] },
    story: { features: ["feature1", "feature2", "feature3", "feature4"], details: ["detail1"] },
    platform: "AI",
    media: { type: "image", src: "/images/projects/copiloto-flujo.svg", altKey: "case.copilot.flow_alt", width: 1600, height: 900 },
    gallery: [
      { type: "image", src: "/images/projects/copiloto-flujo.svg", altKey: "case.copilot.flow_alt", width: 1600, height: 900 },
    ],
    nameKey: "case.copilot.name",
    summaryKey: "case.copilot.summary",
    detailKey: "case.copilot.detail",
    category: "professional",
    technologies: ["Cursor", "Markdown", "Redmine"],
  },
  {
    id: "agent-harness",
    story: { features: ["feature1", "feature2", "feature3", "feature4", "feature5"], details: ["detail2", "detail3", "detail4", "detail1"], noteKey: "case.harness.art_note" },
    platform: "AI",
    media: { type: "image", src: "/images/projects/ae-harness-anatomia.svg", altKey: "case.harness.anatomy_alt", width: 1600, height: 900 },
    gallery: [
      { type: "image", src: "/images/projects/ae-harness-anatomia.svg", altKey: "case.harness.anatomy_alt", width: 1600, height: 900 },
      { type: "image", src: "/images/projects/ae-harness-definicion.webp", altKey: "case.harness.definition_alt", width: 1672, height: 941 },
      { type: "image", src: "/images/projects/ae-harness-procedimientos.webp", altKey: "case.harness.process_alt", width: 1672, height: 941 },
      { type: "image", src: "/images/projects/ae-harness-evaluacion.webp", altKey: "case.harness.evaluation_alt", width: 1672, height: 941 },
    ],
    nameKey: "case.harness.name",
    summaryKey: "case.harness.summary",
    detailKey: "case.harness.detail",
    category: "personal",
    status: "in-development",
    technologies: ["Markdown", "AI agents"],
  },
];

// Single display order shared by the home gallery and the /projects archive:
// master's apps, personal work (mobile, then web), then applied AI.
const displayOrder = ["gamevision", "matchvision", "sync-app", "bd-peliculas", "casahumedo", "copiloto-cerebro", "agent-harness"];
export const featuredCaseStudies = displayOrder.map(id => caseStudies.find(project => project.id === id)!);

// Group labels shared by the home cards and the /projects sections.
export type ProjectGroup = "mobile" | "personal" | "ai";
export const projectGroupTitleKey: Record<ProjectGroup, string> = { mobile: "projects.group.mobile", personal: "projects.group.personal", ai: "section.ai_ecosystem" };
export const projectGroup = (project: CaseStudy): ProjectGroup => project.platform === "AI" ? "ai" : project.category === "academic" ? "mobile" : "personal";

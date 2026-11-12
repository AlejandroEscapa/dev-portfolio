export type ProjectMedia = { type: "image"; src: string; altKey: string; width: number; height: number } | { type: "video"; src: string; poster: string; altKey: string; width: number; height: number };
export type CaseStudy = {
  platform: "Android" | "iOS" | "Web" | "AI";
  media?: ProjectMedia;
  gallery?: ProjectMedia[];
  demoUrl?: string;
  id: string;
  nameKey: string;
  summaryKey: string;
  detailKey?: string;
  category: "academic" | "personal" | "professional";
  status?: "in-development";
  technologies: string[];
  githubUrl?: string;
  privateRepository?: boolean;
};

export const caseStudies: CaseStudy[] = [
  {
    id: "gamevision",
    platform: "Android",
    media: { type: "image", src: "/images/projects/gamevision-search.webp", altKey: "case.gamevision.search_alt", width: 1080, height: 2400 },
    gallery: [
      { type: "image", src: "/images/projects/gamevision-search.webp", altKey: "case.gamevision.search_alt", width: 1080, height: 2400 },
      { type: "image", src: "/images/projects/gamevision-detail.webp", altKey: "case.gamevision.game_detail_alt", width: 1080, height: 2167 },
      { type: "image", src: "/images/projects/gamevision-news.webp", altKey: "case.gamevision.news_alt", width: 1080, height: 2400 },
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
    platform: "iOS",
    media: { type: "image", src: "/images/projects/matchvision-home.webp", altKey: "case.matchvision.home_alt", width: 1080, height: 1946 },
    gallery: [
      { type: "image", src: "/images/projects/matchvision-home.webp", altKey: "case.matchvision.home_alt", width: 1080, height: 1946 },
      { type: "image", src: "/images/projects/matchvision-matches.webp", altKey: "case.matchvision.matches_alt", width: 1080, height: 1941 },
      { type: "image", src: "/images/projects/matchvision-settings.webp", altKey: "case.matchvision.settings_alt", width: 1080, height: 1941 },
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
    platform: "Web",
    media: { type: "image", src: "/images/projects/bd-peliculas-demo.webp", altKey: "case.bdpeliculas.demo_image_alt", width: 1440, height: 900 },
    gallery: [
      { type: "image", src: "/images/projects/bd-peliculas-demo.webp", altKey: "case.bdpeliculas.demo_image_alt", width: 1440, height: 900 },
      { type: "image", src: "/images/projects/bd-peliculas-perfil-demo.webp", altKey: "case.bdpeliculas.demo_profile_alt", width: 1440, height: 900 },
      { type: "image", src: "/images/projects/bd-peliculas.jpg", altKey: "case.bdpeliculas.image_alt", width: 1265, height: 712 },
      { type: "image", src: "/images/projects/bd-peliculas-ficha.jpg", altKey: "case.bdpeliculas.detail_image_alt", width: 1280, height: 720 },
      { type: "image", src: "/images/projects/bd-peliculas-perfil.jpg", altKey: "case.bdpeliculas.profile_image_alt", width: 1265, height: 712 },
    ],
    demoUrl: "https://bd-peliculas-weld.vercel.app/",
    detailKey: "case.bdpeliculas.detail",
    nameKey: "case.bdpeliculas.name",
    summaryKey: "case.bdpeliculas.summary",
    category: "personal",
    technologies: ["Python", "SQLite", "HTML/CSS/JavaScript", "TMDB", "OMDb", "unittest"],
  },
  {
    id: "casahumedo",
    platform: "Web",
    gallery: [
      { type: "video", src: "/videos/casa-humedo-portfolio.mp4", poster: "/images/projects/casa-humedo.jpg", altKey: "case.casahumedo.video_alt", width: 1920, height: 1080 },
      { type: "image", src: "/images/projects/casa-humedo.jpg", altKey: "case.casahumedo.image_alt", width: 1265, height: 712 },
    ],
    media: { type: "image", src: "/images/projects/casa-humedo.jpg", altKey: "case.casahumedo.image_alt", width: 1265, height: 712 },
    detailKey: "case.casahumedo.detail",
    demoUrl: "https://casa-humedo-demo.vercel.app",
    nameKey: "case.casahumedo.name",
    summaryKey: "case.casahumedo.summary",
    category: "personal",
    technologies: ["Next.js 14", "TypeScript", "Tailwind CSS", "Supabase", "n8n", "Framer Motion"],
  },
  {
    id: "sync-app",
    platform: "Android",
    media: { type: "image", src: "/images/projects/sync-panel.webp", altKey: "case.sync.panel_alt", width: 1080, height: 2424 },
    gallery: [
      { type: "image", src: "/images/projects/sync-panel.webp", altKey: "case.sync.panel_alt", width: 1080, height: 2424 },
      { type: "image", src: "/images/projects/sync-metricas.webp", altKey: "case.sync.metrics_alt", width: 1080, height: 2424 },
      { type: "image", src: "/images/projects/sync-analisis.webp", altKey: "case.sync.insights_alt", width: 1080, height: 2424 },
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
    platform: "AI",
    nameKey: "case.copilot.name",
    summaryKey: "case.copilot.summary",
    detailKey: "case.copilot.detail",
    category: "professional",
    technologies: ["Cursor", "Markdown", "Redmine"],
    privateRepository: true,
  },
  {
    id: "ae-agent-harness",
    platform: "AI",
    media: { type: "image", src: "/images/projects/ae-harness-definicion.webp", altKey: "case.harness.definition_alt", width: 1672, height: 941 },
    gallery: [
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
    privateRepository: true,
  },
];

const projectOrder = ["gamevision", "matchvision", "casahumedo", "bd-peliculas", "sync-app"];
const aiOrder = ["copiloto-cerebro", "ae-agent-harness"];
export const projectCases = projectOrder.map(id => caseStudies.find(project => project.id === id)!);
export const aiCases = aiOrder.map(id => caseStudies.find(project => project.id === id)!);
export const featuredCaseStudies = [...projectCases, ...aiCases];

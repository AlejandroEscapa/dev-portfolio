export type CaseStudy = {
  id: string;
  nameKey: string;
  summaryKey: string;
  detailKey?: string;
  category: "academic" | "personal";
  status?: "in-development";
  technologies: string[];
  githubUrl?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    id: "gamevision",
    nameKey: "case.gamevision.name",
    summaryKey: "case.gamevision.summary",
    detailKey: "case.gamevision.detail",
    category: "academic",
    technologies: ["Kotlin", "Jetpack Compose", "MVVM"],
    githubUrl: "https://github.com/AlejandroEscapa/GameVisionTFM",
  },
  {
    id: "matchvision",
    nameKey: "case.matchvision.name",
    summaryKey: "case.matchvision.summary",
    detailKey: "case.matchvision.detail",
    category: "academic",
    technologies: ["Swift", "SwiftUI", "Firebase"],
    githubUrl: "https://github.com/AlejandroEscapa/MatchVisionTFM",
  },
  {
    id: "bd-peliculas",
    nameKey: "case.bdpeliculas.name",
    summaryKey: "case.bdpeliculas.summary",
    detailKey: "case.bdpeliculas.detail",
    category: "personal",
    technologies: ["Python", "SQLite"],
    githubUrl: "https://github.com/AlejandroEscapa/bd-peliculas",
  },
  {
    id: "casahumedo",
    nameKey: "case.casahumedo.name",
    summaryKey: "case.casahumedo.summary",
    category: "personal",
    technologies: [],
  },
  {
    id: "sync-app",
    nameKey: "case.sync.name",
    summaryKey: "case.sync.summary",
    category: "personal",
    status: "in-development",
    technologies: ["Kotlin", "Health Connect"],
  },
];

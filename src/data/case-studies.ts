export type ProjectMedia = { type: "image"; src: string; altKey: string; width: number; height: number } | { type: "video"; src: string; poster: string; altKey: string; width: number; height: number };
export type CaseStudy = {
  platform: "Android" | "iOS" | "Web";
  media?: ProjectMedia;
  gallery?: ProjectMedia[];
  demoUrl?: string;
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
    platform: "Android",
    nameKey: "case.gamevision.name",
    summaryKey: "case.gamevision.summary",
    detailKey: "case.gamevision.detail",
    category: "academic",
    technologies: ["Kotlin", "Jetpack Compose", "MVVM"],
    githubUrl: "https://github.com/AlejandroEscapa/GameVisionTFM",
  },
  {
    id: "matchvision",
    platform: "iOS",
    nameKey: "case.matchvision.name",
    summaryKey: "case.matchvision.summary",
    detailKey: "case.matchvision.detail",
    category: "academic",
    technologies: ["Swift", "SwiftUI", "Firebase"],
    githubUrl: "https://github.com/AlejandroEscapa/MatchVisionTFM",
  },
  {
    id: "bd-peliculas",
    platform: "Web",
    media: { type: "image", src: "/images/projects/bd-peliculas.jpg", altKey: "case.bdpeliculas.image_alt", width: 1265, height: 712 },
    gallery: [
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
    detailKey: "case.sync.detail",
    nameKey: "case.sync.name",
    summaryKey: "case.sync.summary",
    category: "personal",
    status: "in-development",
    technologies: ["Kotlin", "Health Connect"],
  },
];

export const featuredCaseStudies = caseStudies.slice(0, 3);

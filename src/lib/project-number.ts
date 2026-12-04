import { featuredCaseStudies, type CaseStudy } from "@/data/case-studies";

/** «Nº 0x»: position in the featured catalogue, shared by the home wall and the project case. */
export const projectNumber = (project: CaseStudy) => `Nº ${String(featuredCaseStudies.findIndex(item => item.id === project.id) + 1).padStart(2, "0")}`;

import type { Metadata } from "next";

export const SITE_URL = "https://ncorrea.com.ar";

export const routes = [
  {
    path: "/",
    title: "Nicolás Correa · Backend & Infrastructure",
    description:
      "Ingeniería en Sistemas, backend e infraestructura. Portfolio, proyectos y homeserver / Information Systems Engineering, backend, infrastructure and projects.",
  },
  {
    path: "/sobre-mi",
    title: "Sobre mí · About me",
    description:
      "Experiencia, educación y CV de Nicolás Correa / Experience, education and CV.",
  },
  {
    path: "/proyectos",
    title: "Proyectos · Projects",
    description:
      "Trabajos para clientes, proyectos propios y de aprendizaje / Client work, own projects and learning work.",
  },
] as const;

export function pageMetadata(path: (typeof routes)[number]["path"]): Metadata {
  const { title, description } = routes.find((r) => r.path === path)!;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path },
  };
}

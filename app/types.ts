export type ProjectCategory = "ecommerce" | "showcase" | "webApp";

export type Project = {
  title: string;
  summary: string;
  category: ProjectCategory;
  description: string;
  objective: string;
  features: string[];
  image: string;
  previewAspectRatio?: string;
  technologies: string[];
  githubLink: string | null;
  liveLink: string | null;
  featured: boolean;
};

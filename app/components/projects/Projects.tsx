"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import type { Project, ProjectCategory } from "../../types";
import Card from "./Card";
import ScrambleHover from "../shared/ScrambleHover";
import styles from "./Projects.module.css";

type ProjectFilter = "all" | ProjectCategory;

const Projects = () => {
  const { t } = useTranslation();
  const title = t("workSection.title");
  const titleSplit = title.lastIndexOf(" ");
  const titleLead = titleSplit < 0 ? "" : title.slice(0, titleSplit + 1);
  const titleAccent = title.slice(titleSplit + 1);
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("all");

  const projects: Project[] = [
    {
      title: t("projects.6.title"),
      summary: t("projects.6.summary"),
      category: "ecommerce",
      description: t("projects.6.description"),
      objective: t("projects.6.objective"),
      features: t("projects.6.features", { returnObjects: true }) as string[],
      image: "/projectsImg/mockup_7titaaa.jpeg",
      previewAspectRatio: "1120 / 825",
      technologies: ["React", "Node.js", "PostgreSQL", "Express", "Tailwind CSS"],
      githubLink: "https://github.com/ouaadZouhair/7titaaa_shop",
      liveLink: "https://7titaaa.vercel.app/",
      featured: true,
    },
    {
      title: t("projects.3.title"),
      summary: t("projects.3.summary"),
      category: "ecommerce",
      description: t("projects.3.description"),
      objective: t("projects.3.objective"),
      features: t("projects.3.features", { returnObjects: true }) as string[],
      image: "/projectsImg/ecommerceProject.webp",
      technologies: ["HTML", "CSS", "JavaScript"],
      githubLink: "https://github.com/ouaadZouhair/topico/tree/master",
      liveLink: "https://ecotopico.netlify.app/",
      featured: true,
    },
    {
      title: t("projects.0.title"),
      summary: t("projects.0.summary"),
      category: "ecommerce",
      description: t("projects.0.description"),
      objective: t("projects.0.objective"),
      features: t("projects.0.features", { returnObjects: true }) as string[],
      image: "/projectsImg/Ecommerce.webp",
      technologies: ["React", "Node.js", "MongoDB", "Express", "Tailwind CSS", "React-router", "Redux", "Axios", "React-Form", "Chart.js"],
      githubLink: "https://github.com/ouaadZouhair/epic7ataShop",
      liveLink: null,
      featured: true,
    },
    {
      title: t("projects.4.title"),
      summary: t("projects.4.summary"),
      category: "webApp",
      description: t("projects.4.description"),
      objective: t("projects.4.objective"),
      features: t("projects.4.features", { returnObjects: true }) as string[],
      image: "/projectsImg/forkify.webp",
      technologies: ["HTML", "CSS", "JavaScript"],
      githubLink: null,
      liveLink: null,
      featured: true,
    },
    {
      title: t("projects.2.title"),
      summary: t("projects.2.summary"),
      category: "showcase",
      description: t("projects.2.description"),
      objective: t("projects.2.objective"),
      features: t("projects.2.features", { returnObjects: true }) as string[],
      image: "/projectsImg/bankist.webp",
      technologies: ["HTML", "CSS", "JavaScript"],
      githubLink: null,
      liveLink: null,
      featured: true,
    },
    {
      title: t("projects.5.title"),
      summary: t("projects.5.summary"),
      category: "showcase",
      description: t("projects.5.description"),
      objective: t("projects.5.objective"),
      features: t("projects.5.features", { returnObjects: true }) as string[],
      image: "/projectsImg/Portfolio.webp",
      technologies: ["HTML", "CSS", "JavaScript", "Tailwind CSS"],
      githubLink: null,
      liveLink: null,
      featured: true,
    },
  ];

  const filters: { id: ProjectFilter; label: string }[] = [
    { id: "all", label: t("workSection.filters.all") },
    { id: "ecommerce", label: t("workSection.filters.ecommerce") },
    { id: "showcase", label: t("workSection.filters.showcase") },
    { id: "webApp", label: t("workSection.filters.webApp") },
  ];

  const visibleProjects = projects.filter(
    (project) => project.featured && (activeFilter === "all" || project.category === activeFilter),
  );

  return (
    <section className={`page-container page-section ${styles.projectsPage}`} aria-labelledby="work-heading">
      <header className={styles.header}>
        <h1 id="work-heading">{titleLead}<span>{titleAccent}.</span></h1>
        <p className={styles.description}>{t("workSection.description")}</p>
      </header>

      <div className={styles.filters} role="group" aria-label={t("workSection.filtersLabel")}>
        {filters.map((filter) => (
          <button
            type="button"
            key={filter.id}
            className={activeFilter === filter.id ? styles.activeFilter : styles.filter}
            aria-pressed={activeFilter === filter.id}
            onClick={() => setActiveFilter(filter.id)}
          >
            <ScrambleHover>{filter.label}</ScrambleHover>
          </button>
        ))}
      </div>

      <div className={styles.grid} aria-live="polite">
        {visibleProjects.map((project) => (
          <Card project={project} index={projects.indexOf(project)} key={project.image} />
        ))}
      </div>
    </section>
  );
};

export default Projects;

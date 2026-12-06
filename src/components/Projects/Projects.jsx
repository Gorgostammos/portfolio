import { useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
import ProjectCard from "./ProjectCard";
import project from "./projectData.js";

const featuredProjects = project.filter((item) => item.Featured);

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = featuredProjects[activeIndex];
  const total = featuredProjects.length;

  if (!activeProject) return null;

  function changeProject(step) {
    // Gå videre fra siste til første prosjekt, eller tilbake fra første til siste.
    setActiveIndex((current) => (current + step + total) % total);
  }

  return (
    <section id="prosjekter" className="text-left">
      <h2 className="mb-8 text-4xl font-bold text-heading">
        Utvalgte prosjekter
      </h2>

      <p className="mb-8 text-[16px] text-secondary-text">
        Et utvalg av nettsider og applikasjoner jeg har utviklet gjennom jobb,
        studier og egne prosjekter.
      </p>

      {/* Listen ligger over kortet på mobil og til venstre på store skjermer. */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_2fr]">
        <ul>
          {featuredProjects.map((p, index) => (
            <li key={p.title}>
              <button
                type="button"
                aria-pressed={index === activeIndex}
                onClick={() => setActiveIndex(index)}
              >
                {p.title}
              </button>
            </li>
          ))}
        </ul>

        {/* Kortet og knappene deler samme kolonne. */}
        <div className="min-w-0">
          <ProjectCard key={activeProject.title} project={activeProject} />

          {total > 1 && (
            <div className="mt-4 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => changeProject(-1)}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-iconBg px-4 text-primary-text hover:bg-hover-Icon"
              >
                <FontAwesomeIcon icon={faChevronLeft} aria-hidden="true" />
                Forrige
              </button>

              <span aria-live="polite" className="text-sm text-secondary-text">
                <span className="sr-only">
                  {activeProject.title}, prosjekt{" "}
                </span>
                {activeIndex + 1} av {total}
              </span>

              <button
                type="button"
                onClick={() => changeProject(1)}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-iconBg px-4 text-primary-text hover:bg-hover-Icon"
              >
                Neste
                <FontAwesomeIcon icon={faChevronRight} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Lenken ligger under hele griden. */}
      <Link
        to="/prosjekter"
        className="mt-6 inline-flex min-h-11 items-center rounded-xl bg-iconBg px-4 text-primary-text hover:bg-hover-Icon"
      >
        Se alle prosjekter
      </Link>
    </section>
  );
}

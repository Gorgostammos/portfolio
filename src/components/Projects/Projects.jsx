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
    <section id="prosjekter" className="mx-auto w-full max-w-6xl text-left">
      <h2 className="mb-8 text-4xl font-bold text-heading">
        Utvalgte prosjekter
      </h2>

      <p className="mb-8 text-[16px] text-secondary-text">
        Et utvalg av nettsider og applikasjoner jeg har utviklet gjennom jobb,
        studier og egne prosjekter.
      </p>

      {/* Listen ligger over kortet på mobil og til venstre på store skjermer. */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1fr_2.7fr]">
        <ul className="grid grid-cols-3 gap-1.5 lg:grid-cols-1 lg:gap-2">
          {featuredProjects.map((p, index) => (
            <li key={p.title}>
              <button
                type="button"
                aria-pressed={index === activeIndex}
                onClick={() => setActiveIndex(index)}
                className="relative w-full text-center px-1 py-2 lg:text-left rounded-xl border border-transparent lg:px-5 lg:py-4 aria-pressed:border-accent-light aria-pressed:bg-accent-light/10 bg-card"
              >
                {index === activeIndex && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-1/2 h-8 w-1 -translate-y-1/2 rounded-full bg-accent-light"
                  />
                )}

                <span className="lg:hidden">
                  {p.shortTitle}
                </span>

                <span className="hidden lg:block font-bold text-xl">
                  {p.title}
                </span>
                <span className="hidden lg:block text-sm text-secondary-text">
                  {p.category}
                </span>
              </button>
            </li>
          ))}
        </ul>

        {/* Kortet og knappene deler samme kolonne. */}
        <div className="min-w-0 overflow-hidden rounded-card border border-card-border bg-card [&>article]:border-0 [&>article]:rounded-none  lg:[&_img]:aspect-[5/2]">
          <ProjectCard project={activeProject} />

          {total > 1 && (
            <div className="border-t border-card-border px-6 py-3 flex items-center justify-between gap-2">
              <span aria-live="polite" className="text-sm text-secondary-text">
                <span className="sr-only">
                  {activeProject.title}, prosjekt{" "}
                </span>
                {activeIndex + 1} av {total}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => changeProject(-1)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-card-border bg-transparent px-4 text-primary-text hover:bg-hover-Icon"
                >
                  <FontAwesomeIcon icon={faChevronLeft} aria-hidden="true" />
                  Forrige
                </button>

                <button
                  type="button"
                  onClick={() => changeProject(1)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-card-border bg-transparent  px-4 text-primary-text hover:bg-hover-Icon"
                >
                  Neste
                  <FontAwesomeIcon icon={faChevronRight} aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-center mt-6 ">
        {/* Lenken ligger under hele griden. */}
        <Link
          to="/prosjekter"
          className="inline-flex min-h-11 items-center rounded-full bg-accent-light px-6 text-background font-semibold hover:bg-accent-light/90"
        >
          Se alle prosjekter
        </Link>
      </div>
    </section>
  );
}

import React from "react";
import ProjectCard from "./ProjectCard";
import projects from "../data/projects";

const selected = projects.filter((project) => project.featured);
const other = projects.filter((project) => !project.featured);
const renderProject = (project) => <ProjectCard key={project.name} project={project} />;

export default function Projects() {
  return (
    <section className="pb-10">
      <h2 className="mb-3 text-2xl font-semibold tracking-tight">Selected projects</h2>
      {selected.map(renderProject)}
      <details className="border-t border-zinc-200 dark:border-zinc-800">
        <summary className="cursor-pointer py-4 text-sm font-medium">More projects ({other.length})</summary>
        {other.map(renderProject)}
      </details>
    </section>
  );
}

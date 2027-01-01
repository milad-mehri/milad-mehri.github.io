import React from "react";
import { Link } from "react-router-dom";
import projects from "../data/projects";

const project = projects.find(({ name }) => name === "Pinpoint");

export default function PinpointOverview() {
  return (
    <main className="min-h-screen bg-white px-6 py-12 text-zinc-950 dark:bg-zinc-950 dark:text-white">
      <article className="mx-auto max-w-xl space-y-6 leading-7">
        <Link className="text-sm underline underline-offset-4" to="/">← Milad Mehri</Link>
        <header className="flex items-center gap-4">
          <img className="h-16 w-16 rounded-lg" src={project.image} alt="" />
          <div>
            <h1 className="text-3xl font-semibold">Pinpoint</h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">Archived project · November 2025</p>
          </div>
        </header>
        <p>I built a daily puzzle game where players had to figure out what a set of clues had in common. The game reached over <strong>1 million visitors across 168 countries</strong>.</p>
        <p>Players could also create puzzles and share them with friends. That gave them a way to keep playing together after they finished the daily challenge.</p>
        <p className="border-t border-zinc-200 pt-4 text-sm dark:border-zinc-800">Built with {project.tech}.</p>
      </article>
    </main>
  );
}

import React, { useState } from "react";
import { FaGithub, FaExternalLinkAlt, FaPlay } from "react-icons/fa";
import Entry from "./Entry";

export default function ProjectCard({ project }) {
  const [playing, setPlaying] = useState(false);
  const videoId = project.demo?.split("/").pop();
  const { name, image, date, tech, github, link, linkLabel, bulletPoints } = project;
  return (
    <Entry title={name} image={image} date={date} tech={tech}
      highlight={bulletPoints[0]} details={bulletPoints.slice(1)}
      links={[[link, linkLabel || "View project", FaExternalLinkAlt], [github, "GitHub", FaGithub], [project.demo, "Watch on YouTube", FaPlay]]}>
      {videoId && (playing ? (
        <iframe
          className="mt-4 block w-full rounded-lg bg-black"
          style={{ aspectRatio: "16 / 9", minHeight: 200 }}
          title={name + " — 30-second demo"}
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
          referrerPolicy="strict-origin-when-cross-origin"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="relative mt-4 flex w-full items-center justify-center overflow-hidden rounded-lg bg-zinc-900 text-white"
          style={{ aspectRatio: "16 / 9", minHeight: 200 }}
          aria-label={`Play the 30-second ${name} demo`}
        >
          <img
            className="absolute inset-0 h-full w-full object-cover"
            src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
            loading="lazy"
            alt=""
          />
          <span className="relative inline-flex items-center gap-2 rounded-full bg-black/80 px-5 py-3 text-sm font-semibold">
            <FaPlay size={13} /> Play 30s demo
          </span>
        </button>
      ))}
    </Entry>
  );
}

import React from "react";
import { FaExternalLinkAlt } from "react-icons/fa";
import Entry from "./Entry";

export default function ExperienceCard({ experience }) {
  const { company, position, image, date, tech, link, linkLabel, bulletPoints } = experience;
  return (
    <Entry
      title={company}
      subtitle={position}
      image={image}
      date={date}
      tech={tech}
      links={[[link, linkLabel || "Website", FaExternalLinkAlt]]}
      highlight={bulletPoints[0]}
      details={bulletPoints.slice(1)}
    />
  );
}

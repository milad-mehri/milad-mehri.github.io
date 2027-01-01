import React from "react";
import ExperienceCard from "./ExperienceCard";
import experience from "../data/experience";

export default function Experience() {
  return (
    <section className="mb-10">
      <h2 className="mb-3 text-2xl font-semibold tracking-tight">Experience</h2>
      {experience.map((role) => <ExperienceCard key={role.company} experience={role} />)}
    </section>
  );
}

import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { IoDocumentTextOutline, IoMailOutline } from "react-icons/io5";

const Intro = () => (
  <header className="portrait-header mx-auto grid max-w-3xl grid-cols-[1fr_auto] items-center gap-x-4 pb-9 pt-9 sm:gap-x-8 sm:pt-12">
      <h1 className="self-end text-3xl font-semibold tracking-tight sm:text-5xl">Milad Mehri</h1>
      <p className="mt-2 self-start text-sm font-medium sm:text-base">
        UBC Computer Science<span className="hidden sm:inline"> · </span>
        <span className="block sm:inline">Graduating May 2028</span>
      </p>
      <p className="col-span-2 mt-4 max-w-xl leading-6 sm:col-span-1 text-zinc-600 dark:text-zinc-300">
        Former SDE Intern at{" "}
        <a className="font-semibold underline underline-offset-4" href="https://www.linkedin.com/company/amazon/" target="_blank" rel="noreferrer">Amazon</a>
        {" "}and{" "}
        <a className="font-semibold underline underline-offset-4" href="https://netverge.com/" target="_blank" rel="noreferrer">Netverge</a>
        <span className="block">
          My daily puzzle game{" "}
          <a className="font-medium underline underline-offset-4" href="/#/pinpoint">Pinpoint</a>
          {" "}reached over <strong className="whitespace-nowrap font-semibold text-teal-800 dark:text-teal-300">1 million visitors</strong>.
        </span>
      </p>
      <p className="col-span-2 mt-3 text-sm sm:col-span-1 font-semibold text-teal-800 dark:text-teal-300">Open to software engineering internships</p>
      <nav aria-label="Resume and contact" className="col-span-2 mt-5 contact-links items-center text-sm font-medium">
        <a className="inline-flex items-center justify-center gap-2 rounded-md bg-zinc-900 px-4 py-2.5 text-white hover:bg-zinc-700 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
          href="/MiladMehriResume.pdf" target="_blank" rel="noreferrer" aria-label="View resume (PDF)">
          <IoDocumentTextOutline size={17} /> Resume
        </a>
        <a className="contact" href="mailto:memm.milad@gmail.com"><IoMailOutline size={17} /> Email</a>
        <a className="contact" href="https://github.com/milad-mehri" target="_blank" rel="noreferrer"><FaGithub /> GitHub</a>
        <a className="contact" href="https://www.linkedin.com/in/milad-mehri1/" target="_blank" rel="noreferrer"><FaLinkedin /> LinkedIn</a>
      </nav>
    <img src="/1754886728692.jpg" alt="" width="132" height="132"
      className="portrait h-20 w-20 rounded-lg object-cover sm:h-36 sm:w-36" />
  </header>
);
export default Intro;

import React from "react";

export default function Entry({ title, image, date, subtitle, tech, highlight, details, links, children }) {
  return (
    <article className="entry grid grid-cols-[auto_1fr] items-start gap-x-3 border-t border-zinc-200 py-5 sm:gap-x-5 dark:border-zinc-800">
      <img src={image} loading="lazy" width="44" height="44" alt=""
        className="row-span-1 h-10 w-10 sm:row-span-5 shrink-0 rounded-md border border-zinc-200 bg-white object-cover sm:h-11 sm:w-11 dark:border-zinc-800" />
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
          <div className="flex flex-wrap items-center gap-x-4">
            <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-zinc-600 dark:text-zinc-400">
              {links.map(([href, label, Icon]) => href && (
                <a key={label} className="contact py-1" href={href} target="_blank" rel="noreferrer" aria-label={title + " " + label}>
                  <Icon size={13} />{label}
                </a>
              ))}
            </div>
          </div>
          {date && <span className="hidden sm:inline text-sm tabular-nums text-zinc-600 dark:text-zinc-400">{date}</span>}
        </div>
        {subtitle && <p className="text-sm font-medium">{subtitle}</p>}
        {date && <p className="mt-0.5 text-xs tabular-nums text-zinc-600 dark:text-zinc-400 sm:hidden">{date}</p>}
      </div>
      <div className="col-span-2 sm:col-span-1">
        <p className="mt-2 text-[15px] leading-6 text-zinc-700 dark:text-zinc-300">{highlight}</p>
        {children}
        <p className="mt-2 hidden text-sm text-zinc-600 dark:text-zinc-400 sm:block">{tech}</p>
        {(tech || details.length > 0) && (
          <details className={details.length ? "mt-1 text-sm leading-6" : "mt-1 text-sm leading-6 sm:hidden"}>
            <summary className="entry-toggle w-fit py-2 sm:py-1 cursor-pointer font-medium text-teal-800 dark:text-teal-300">
              <span className="when-closed">{details.length ? "More details" : "Technologies"}</span>
              <span className="when-open">Show less</span>
              <span className="sr-only"> about {title}</span>
            </summary>
            <p className="py-1 text-zinc-600 dark:text-zinc-400 sm:hidden">{tech}</p>
            {details.length > 0 && <ul className="mt-2 list-disc space-y-1 pl-4">
              {details.map((point, i) => <li key={i}>{point}</li>)}
            </ul>}
          </details>
        )}
      </div>
    </article>
  );
}

import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { GithubIcon } from '../components/SocialIcons';
import { PROJECTS } from '../data/portfolioData';

export default function ProjectDetail() {
  const { slug } = useParams();
  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = currentIndex >= 0 ? PROJECTS[currentIndex] : null;

  if (!project) {
    return (
      <div className="animate-fade-up mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <h1 className="font-serif text-3xl font-medium text-[#35332e] dark:text-[#ddd8cd]">
          Project not found
        </h1>
        <p className="mt-3 text-[#676258] dark:text-[#a19c91]">
          This project route doesn&apos;t exist or may have been moved.
        </p>
        <Link
          to="/projects"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#3f5349] px-5 py-2.5 text-sm font-medium text-[#f5f1e9] dark:bg-[#ddd8cd] dark:text-[#171614]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>
      </div>
    );
  }

  const prevProject = currentIndex > 0 ? PROJECTS[currentIndex - 1] : null;
  const nextProject = currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : null;

  return (
    <article className="animate-fade-up mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Link
        to="/projects"
        className="editorial-link inline-flex items-center gap-1.5 text-sm font-medium text-[#676258] hover:text-[#35332e] dark:text-[#a19c91] dark:hover:text-[#ddd8cd]"
      >
        <ArrowLeft className="h-4 w-4" />
        All Projects
      </Link>

      {/* Editorial Header Cover */}
      <header className={`mt-6 rounded-3xl p-8 sm:p-12 ${project.coverClass}`}>
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs opacity-80">
          <span>{project.indexLabel || '—'}</span>
          <span>·</span>
          <span>{project.category}</span>
          <span>·</span>
          <span>{project.year}</span>
        </div>

        <span className={`mt-6 block h-[2px] w-12 ${project.accentBar}`} />

        <h1 className="mt-4 font-serif text-3xl font-medium tracking-tight sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed opacity-85 sm:text-lg">
          {project.tagline}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#3f5349] px-5 py-2.5 text-sm font-medium text-[#f5f1e9] transition-opacity hover:opacity-90 dark:bg-[#ddd8cd] dark:text-[#171614]"
            >
              <GithubIcon className="h-4 w-4" />
              Source Code
            </a>
          ) : null}
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-current/25 px-5 py-2.5 text-sm font-medium transition-opacity hover:opacity-80"
            >
              <ExternalLink className="h-4 w-4" />
              Live Demo
            </a>
          ) : null}
        </div>
      </header>

      {/* Overview */}
      <section className="mt-12 border-b border-[#d6cec0] pb-10 dark:border-[#302e29]">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#4a6b5d] dark:text-[#90ad9f]">
          Overview
        </p>
        <p className="mt-3 max-w-3xl text-base leading-[1.8] text-[#524e47] dark:text-[#b7b2a7]">
          {project.overview}
        </p>
      </section>

      {/* Challenge & Solution */}
      <section className="mt-10 grid gap-8 border-b border-[#d6cec0] pb-10 md:grid-cols-2 dark:border-[#302e29]">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6f695f] dark:text-[#8f8a7f]">
            The Challenge
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#524e47] dark:text-[#b7b2a7]">
            {project.problem}
          </p>
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6f695f] dark:text-[#8f8a7f]">
            The Approach
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#524e47] dark:text-[#b7b2a7]">
            {project.solution}
          </p>
        </div>
      </section>

      {/* Key Features & Stack */}
      <section className="mt-10 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="font-serif text-2xl font-medium text-[#35332e] dark:text-[#ddd8cd]">
            Key Features
          </h2>
          <ul className="mt-5 space-y-3">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm leading-relaxed text-[#524e47] dark:text-[#b7b2a7]"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4a6b5d] dark:bg-[#90ad9f]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <aside className="h-fit rounded-2xl border border-[#d6cec0] bg-[#f5f1e9] p-6 lg:col-span-5 dark:border-[#302e29] dark:bg-[#21201d]">
          <h2 className="font-serif text-xl font-medium text-[#35332e] dark:text-[#ddd8cd]">
            Tech Stack
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md bg-[#e8e2d7] px-2.5 py-1 font-mono text-xs text-[#47433c] dark:bg-[#242420] dark:text-[#dde6df]"
              >
                {tech}
              </span>
            ))}
          </div>
        </aside>
      </section>

      {/* Prev / Next */}
      <nav
        aria-label="Project navigation"
        className="mt-16 grid gap-4 border-t border-[#d6cec0] pt-8 sm:grid-cols-2 dark:border-[#302e29]"
      >
        {prevProject ? (
          <Link
            to={`/projects/${prevProject.slug}`}
            className="group flex flex-col rounded-2xl border border-[#d6cec0] bg-[#f5f1e9] p-5 transition-colors hover:border-[#4a6b5d] dark:border-[#302e29] dark:bg-[#21201d] dark:hover:border-[#90ad9f]"
          >
            <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[#6f695f]">
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
              Previous
            </span>
            <span className="mt-1.5 font-serif text-lg font-medium text-[#35332e] dark:text-[#ddd8cd]">
              {prevProject.title}
            </span>
          </Link>
        ) : (
          <div />
        )}

        {nextProject ? (
          <Link
            to={`/projects/${nextProject.slug}`}
            className="group flex flex-col items-end rounded-2xl border border-[#d6cec0] bg-[#f5f1e9] p-5 text-right transition-colors hover:border-[#4a6b5d] dark:border-[#302e29] dark:bg-[#21201d] dark:hover:border-[#90ad9f]"
          >
            <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[#6f695f]">
              Next
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
            <span className="mt-1.5 font-serif text-lg font-medium text-[#35332e] dark:text-[#ddd8cd]">
              {nextProject.title}
            </span>
          </Link>
        ) : null}
      </nav>
    </article>
  );
}
